variable "aws_region" {
  type        = string
  description = "AWS region"
  default     = "ap-southeast-1"
}

variable "tags" {
  type        = map(string)
  description = "Common resource tags"
  default = {
    Project     = "Cloud-Infrastructure-CI-CD-for-Scalable-App"
    Owner       = "Amin"
    Environment = "dev"
  }
}
