# ============================================================
# www.shmn7iii.ink
# ============================================================

# Worker: www-shmn7iii-ink（Cloudflare の Git 連携 = Workers Builds が main をデプロイする）
# Terraform ではカスタムドメインだけを管理する。Worker 本体（スクリプトと静的アセット）は Workers Builds 側。

# Custom Domain: www.shmn7iii.ink
resource "cloudflare_workers_custom_domain" "www_shmn7iii_ink" {
  # kakioki では environment = "production" を指定しているが、v5 では非推奨なので書かない
  account_id = var.cloudflare_shmn7iii_account_id
  zone_id    = var.cloudflare_shmn7iii_ink_zone_id

  service  = "www-shmn7iii-ink"
  hostname = "www.shmn7iii.ink"
}
