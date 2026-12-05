# API Token Permissions
# Zone Permissions:
#  - Zone > DNS > Edit
#  - Zone > Workers Routes > Edit
# Account Permissions:
#  - Account > Workers Scripts > Edit
variable "cloudflare_api_token" {
  description = "Cloudflare API token"
  type        = string
  sensitive   = true
}

variable "cloudflare_shmn7iii_account_id" {
  description = "Cloudflare account id of shmn7iii"
  type        = string
}

variable "cloudflare_shmn7iii_ink_zone_id" {
  description = "Cloudflare zone id of shmn7iii.ink"
  type        = string
}
