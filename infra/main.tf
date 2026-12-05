data "cloudflare_zone" "this" {
  filter = {
    name = var.zone_name
  }
}

# Worker 本体（スクリプトと静的アセット）は GitHub Actions の wrangler deploy が管理する。
# ここではカスタムドメインだけを管理する。初回は wrangler deploy で Worker を作ってから apply すること。
resource "cloudflare_workers_custom_domain" "www" {
  account_id = var.account_id
  zone_id    = data.cloudflare_zone.this.zone_id
  hostname   = var.hostname
  service    = var.worker_name
}
