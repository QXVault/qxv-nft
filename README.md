# qxv-nft

NFT marketplace for **QXV — Quantum X Vault**: QC-721 with STARK provenance, royalty, quantum NFTs.

> Stage 0: Next.js 16.5.3 marketplace with mock data + secure deps (0 vulnerabilities). Stage 2: RPC integration, mint, buy, auctions, quantum NFTs (QRNG).

## Status

🟡 **Stage 0 (Foundation).** Marketplace page rendered with mock NFTs. RPC integration, mint/buy/auction flows — Stage 2+.

## Stack

- **Next.js 16.5.3** (Turbopack, App Router)
- **React 19.0.4**
- **TypeScript 5.6**
- **npm overrides:** postcss 8.5.28, sharp 0.35.5 (secure transitive deps)

## Security

- `npm audit` — **0 vulnerabilities** (verified via official registry)
- Explicit overrides for `postcss` and `sharp` close transitive CVEs
- `.gitignore`: no `.env`, no secrets, no `node_modules/`, no `.next/`

## Quick start

~~~bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm start
~~~

Note (RU): use mirror for install — `npm config set registry https://registry.npmmirror.com`. For audit — switch to official `registry.npmjs.org`.

## Pages (planned)

| Route | Purpose | Status |
|-------|---------|--------|
| `/` | Marketplace (grid) | ✅ Stage 0 |
| `/nft/[id]` | NFT detail + provenance | 🔴 planned |
| `/mint` | Mint new QC-721 | 🔴 planned |
| `/auctions` | Auctions (QRNG resolution) | 🔴 planned |

## QC-721 (contract)

See [`qxv-contracts/QC721.sol`](https://github.com/QXVault/qxv-contracts/blob/main/src/QC721.sol):

- **STARK provenance** — every mint/transfer/royalty recorded in `Provenance[]`
- **Royalty** — 5–10% to original creator on every resale
- **CEI pattern** — reentrancy-safe transfer
- **Quantum NFTs** — unique, QRNG-generated (Stage 2)

## Stage 2+ roadmap

- **RPC integration** — `qxv_getNFT`, `qxv_getProvenance` (via `qxv-core` RPC)
- **Mint** — call `QC721.mint(tokenId, starkProof, royaltyBps)`
- **Buy / Auction** — marketplace orders, QRNG auction resolution
- **Quantum NFTs** — QRNG-generated metadata/seed
- **NFT as pass** — access to closed chats, events, premium features
- **Vitest** — component + page tests
- **Design** — apply QXV brand

## Docs

- Master document: [qxv-docs](https://github.com/QXVault/qxv-docs)
- NFT spec: [qxv-docs/docs/21-nft.md](https://github.com/QXVault/qxv-docs/blob/main/docs/21-nft.md)
- QC-721 standard: [qxv-docs/specs/qc721.json](https://github.com/QXVault/qxv-docs/blob/main/specs/qc721.json)
- Contracts: [qxv-contracts](https://github.com/QXVault/qxv-contracts)

## License

MIT (to be added at testnet stage).
