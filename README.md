# www.shmn7iii.ink

Astro + Tailwind CSS v4 の静的サイトです。Cloudflare Workers（Static Assets）で配信します。

## 開発

```sh
npm install
npm run dev     # http://localhost:4321
npm run check   # astro check
npm run build   # dist/ に出力
```

## デプロイ

Cloudflare の Git 連携（Workers Builds）で、`main` への push をデプロイします。設定はダッシュボードで行います。

- Worker 名: `www-shmn7iii-ink`（`wrangler.jsonc` の `name` と一致させる）
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

GitHub Actions（`.github/workflows/ci.yml`）は型チェックとビルドだけを行います。

## インフラ

カスタムドメイン（`www.shmn7iii.ink`）は [shmn7iii/outinet](https://github.com/shmn7iii/outinet) の `terraform/cloudflare/workers.tf` で管理しています。Worker 本体は Workers Builds 側です。
