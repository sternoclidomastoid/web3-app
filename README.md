# Web3 App Starter

The canonical RainbowKit / Wagmi starter in [sternoclidomastoid/web3-app](https://github.com/sternoclidomastoid/web3-app), deployed on Cloudflare Workers Static Assets.

## Project layout

- `apps/web3-app`: the one deployable web app.
- `packages/ui`: shared UI components and styles.
- `packages/web3-library` and `packages/web3-ui`: reusable Web3 code.
- `packages/library` and the configuration packages: shared utilities and tooling.

The old `apps/home` source and assets duplicated `apps/web3-app` byte for byte; that duplicate has been removed. Git history preserves it. The other local template checkouts have not been deleted or overwritten.

## Develop

Use Node 24 and Bun 1.3.6.

```sh
bun install --frozen-lockfile
cp apps/web3-app/.env.example apps/web3-app/.env.local
bun run dev --filter=web3-app
bun run build:web
bun run preview
```

`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` is optional: without it, the starter supports injected browser wallets. With your own Reown project ID, RainbowKit also offers its default wallet connectors. Set your allowed deployed origins in the Reown dashboard. This is a public build-time value, not a server secret. CI reads it from the matching repository Actions variable.

Wagmi and Viem versions are unified through root overrides so RainbowKit and the app share a single wallet context. There is one provider tree, owned by the root layout. Builds validate types and lint instead of skipping failures.

## Deploy

```sh
direnv exec .. bun run deploy
```

The static export in `apps/web3-app/out` is deployed by `wrangler.jsonc` to the personal account. No Next.js server or database runs in production. The Worker is `web3-app`, at https://web3-app.taros-broken-2r.workers.dev.

Pushes to `main` deploy through `.github/workflows/cloudflare.yml`; pull requests build without deploying. Configure the `CLOUDFLARE_API_TOKEN` Actions secret. A copied template must change the account ID and Worker name in `wrangler.jsonc` to its intended deployment target.

## Which template to use

Use this repository for RainbowKit / Wagmi wallet-based apps. The newer `sternoclidomastoid/app-template` is the general personal app starter (pnpm, shared workspace UI, and a different wallet/auth stack); keep it independent rather than merging incompatible project layouts. The local `2025-web3-app-template` checkout also points at this Web3 repository and is an older revision, not another canonical remote. Its local files remain intact.
