# Neon for agent platforms

Use the [Neon Agent Plan](https://neon.com/docs/introduction/agent-plan)
to provision a Lakebase Postgres project for each user, app or agent. This
repository contains the [platform skill](skills/neon-postgres-agent-platforms/SKILL.md)
and runnable TypeScript samples for the [AI Agent integration guide](https://neon.com/docs/guides/ai-agent-integration).

For the generated app itself, use the [core Neon skills](https://github.com/neondatabase/agent-skills)
for Postgres, Managed Better Auth, Object Storage, Functions, AI Gateway and Realtime.

## Quick start

[![neon-postgres-agent-platforms](https://shieldcn.dev/skills/installs/neondatabase/neon-for-agent-platforms/neon-postgres-agent-platforms.svg?variant=branded&size=xs&label=neon-postgres-agent-platforms)](https://skills.sh/neondatabase/neon-for-agent-platforms/neon-postgres-agent-platforms)

Install the platform skill with the [Neon CLI](https://neon.com/docs/cli):

```bash
neon skills -s neon-postgres-agent-platforms -y
```

Or use the skills CLI:

```bash
npx skills add neondatabase/neon-for-agent-platforms -s neon-postgres-agent-platforms
```

### Run the samples

With Node.js 20.19.0 or later, run the following in a clone. If you installed the
skill, start in its `scripts/` directory and skip the first two commands.

```bash
git clone https://github.com/neondatabase/neon-for-agent-platforms.git
cd neon-for-agent-platforms/skills/neon-postgres-agent-platforms/scripts
npm ci
npm run auth-users -- meta
```

This builds the samples and prints the Managed Better Auth routes and an
example SQL query without calling the API. For API calls, set `NEON_API_KEY`
in your environment. Run
`npm run neon:list-projects`, then set `NEON_PROJECT_ID` and run
`npm run branch -- list`. See the [sample catalog](skills/neon-postgres-agent-platforms/references/MANAGEMENT_API_SAMPLES.md)
for provisioning, consumption and [database versioning](https://neon.com/docs/ai/ai-database-versioning).

## Fleet and org model (summary)

Use the sponsored organization for free-tier users and the paid organization
for paying users. Provision with each organization's own key. For tier
changes, use a personal key with access to both organizations, then update
quotas and replace any project-scoped keys in the destination organization.

## Support

Contact your Neon representative or use your shared support channel.
For project limit increases, email [agents@neon.tech](mailto:agents@neon.tech).

## License

[Apache 2.0](LICENSE)
