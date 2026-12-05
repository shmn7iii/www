variable "account_id" {
  description = "Cloudflare のアカウント ID"
  type        = string
}

variable "zone_name" {
  description = "カスタムドメインを置くゾーン"
  type        = string
  default     = "shmn7iii.ink"
}

variable "hostname" {
  description = "Worker に割り当てるホスト名"
  type        = string
  default     = "www.shmn7iii.ink"
}

variable "worker_name" {
  description = "wrangler.jsonc の name と一致させる Worker 名"
  type        = string
  default     = "www-shmn7iii-ink"
}
