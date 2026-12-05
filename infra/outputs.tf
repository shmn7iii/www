output "custom_domain" {
  value = cloudflare_workers_custom_domain.www.hostname
}
