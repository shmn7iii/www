terraform {
  required_version = ">= 1.6"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }

  # TODO: state の保存先を決めたら backend を設定する（例: R2 を S3 互換 backend として使う）
  # backend "s3" {}
}

provider "cloudflare" {
  # 認証は環境変数 CLOUDFLARE_API_TOKEN から読み込む
}
