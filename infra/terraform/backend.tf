# Configure a remote backend before real use.
# terraform {
#   backend "s3" {
#     bucket         = "your-tfstate-bucket"
#     key            = "cloud-infra/terraform.tfstate"
#     region         = "ap-southeast-1"
#     dynamodb_table = "your-tf-locks"
#     encrypt        = true
#   }
# }
