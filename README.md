# www.shmn7iii.ink

Astro + Tailwind CSS v4 の静的サイトです。Cloudflare Workers（Static Assets）にデプロイします。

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

`main` への push で GitHub Actions（`.github/workflows/deploy.yml`）が `wrangler deploy` します。
リポジトリの Secrets に次の 2 つが必要です。

- `CLOUDFLARE_API_TOKEN`（Workers Scripts: Edit）
- `CLOUDFLARE_ACCOUNT_ID`

## インフラ

カスタムドメイン（`www.shmn7iii.ink`）は `infra/` の Terraform（cloudflare/cloudflare v5）で管理します。

```sh
cd infra
cp terraform.tfvars.example terraform.tfvars
export CLOUDFLARE_API_TOKEN=...
terraform init
terraform apply
```
