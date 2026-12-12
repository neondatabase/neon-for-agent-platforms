import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { devNull } from "node:os";
import { test } from "node:test";
import { getProductionBranchId, neonClient } from "./dist/scripts/utils.js";

test("both IDs saved by the old bootstrap are unsafe together", async (t) => {
  const { NEON_API_KEY, NEON_ORG_ID } = process.env;
  assert.ok(NEON_API_KEY && NEON_ORG_ID, "Set NEON_API_KEY and NEON_ORG_ID.");
  const neon = neonClient(NEON_API_KEY);
  const { id: projectId } = await neon.projects.create({
    org_id: NEON_ORG_ID,
    name: `smoke-promote-${crypto.randomUUID()}`,
  });
  t.after(async () => {
    await neon.projects.delete({ projectId });
  });

  // The old bootstrap omitted both restore options, finalizing over its source.
  const prodBranchId = await getProductionBranchId(neon, projectId);
  const snapshot = await neon.snapshots.create({
    projectId,
    branchId: prodBranchId,
  });
  const { id: newDevBranchId } = await neon.snapshots.restore({
    projectId,
    snapshotId: snapshot.id,
    name: "dev",
  });
  assert.notEqual(newDevBranchId, prodBranchId);
  const active = await neon.branches.getDefault({ projectId });
  assert.equal(active.id, newDevBranchId);
  assert.equal(active.restore_status, "finalized");
  assert.equal(active.restored_as, prodBranchId);

  async function ids() {
    const branches = await neon.branches.list({ projectId }).all();
    const snapshots = await neon.snapshots.list({ projectId });
    return {
      production: branches.find((b) => b.default)?.id,
      branches: branches.map((b) => b.id).sort(),
      snapshots: snapshots.map((s) => s.id).sort(),
    };
  }

  const before = await ids();
  for (const command of ["refresh-dev", "promote"]) {
    const result = spawnSync(
      process.execPath,
      ["dist/scripts/promote-safe-production.js", command],
      {
        encoding: "utf8",
        env: {
          DOTENV_CONFIG_PATH: devNull,
          NEON_API_KEY,
          NEON_PROJECT_ID: projectId,
          NEON_PROD_BRANCH_ID: prodBranchId,
          NEON_DEV_BRANCH_ID: newDevBranchId,
        },
      },
    );
    assert.deepEqual(await ids(), before, command);
    assert.equal(result.status, 1);
    assert.match(
      result.stderr,
      /correct or unset NEON_PROD_BRANCH_ID.*bootstrap-dev/i,
    );
    assert.equal(result.stdout, "");
  }
});
