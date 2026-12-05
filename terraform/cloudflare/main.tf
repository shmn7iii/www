terraform {
  cloud {
    organization = "shmn7iii"
    hostname     = "app.terraform.io"
    workspaces {
      project = "www-shmn7iii-ink"
      name    = "www-shmn7iii-ink-cloudflare"
    }
  }

  required_version = "~> 1.14.0"
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}
