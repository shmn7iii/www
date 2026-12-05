# www.shmn7iii.ink

Astro + Tailwind CSS v4 の静的サイトです。Cloudflare Workers（Static Assets）で配信します。

## 開発

```sh
npm install
npm run dev     # http://localhost:4321
npm run check   # astro check
npm run build   # dist/ に出力
```

右下の 2 つのキャラクター（黄色 = shmn7iii、緑 = sttnbnb）を押すと、ページ内でプロフィールが切り替わります。
文面とリンクは `src/data/profiles.ts` にまとめています。

## デプロイ

Cloudflare の Git 連携（Workers Builds）で、`main` への push をデプロイします。設定はダッシュボードで行います。

- Worker 名: `www-shmn7iii-ink`（`wrangler.jsonc` の `name` と一致させる）
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

GitHub Actions（`.github/workflows/ci.yml`）は型チェックとビルドだけを行います。

## インフラ

`terraform/cloudflare/` の Terraform でカスタムドメイン（`www.shmn7iii.ink`）だけを管理します。Worker 本体は Workers Builds 側です。

state 管理・plan/apply は Terraform Cloud で行います。

- **Organization**: `shmn7iii`
- **Project**: `www-shmn7iii-ink`
- **Workspace**: `www-shmn7iii-ink-cloudflare`

変数（API トークン等）は Workspace の Variables に設定します（`variables.tf` を参照）。

```sh
terraform login   # 初回のみ
cd terraform/cloudflare
terraform init
terraform plan
```
