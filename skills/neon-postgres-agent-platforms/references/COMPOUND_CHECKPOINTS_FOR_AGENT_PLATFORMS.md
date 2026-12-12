# Compound checkpoints for agent platforms

An app checkpoint ties the tenant's database state to the code and
configuration that can run against it. Keep a version record in the
platform's database for each checkpoint.

| Dimension | What to record |
| --- | --- |
| Tenant and database | Tenant, organization, project, source branch and snapshot IDs. For recent point-in-time recovery, record the timestamp or LSN within retained history. A branch ID alone points to mutable data. |
| Source revision | Git commit, template hash or artifact digest, including migrations and `neon.ts` when present. |
| Environment | Secret manager version references and configuration versions. Keep raw credentials out of the record. |
| Deployment | App revision, deployment ID and preview or production URL. |
| Agent run | Run ID and workflow status so retries can resume the right operation. |
| Restore and cleanup | Previous and restored branch IDs, verification status and the point at which the old branch can be removed. |

Keep historical checkpoint IDs separate from the tenant's current active
branch ID. [Finalizing a restore](https://neon.com/docs/ai/ai-database-versioning.md#how-restore-works)
changes that active ID. Follow the [restore workflow](CHECKPOINT_ORCHESTRATION_PATTERN.md)
before reconnecting the app.

The [Management API samples](MANAGEMENT_API_SAMPLES.md) cover the Neon
operations. The [example product routes](application-rest-api/CURL_REFERENCE.md)
show how a platform can expose versioning through its own API.
