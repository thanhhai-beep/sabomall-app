export type BannerRequestParam = {
  type: string
}

export type BannerItemResponse = {
  id: string
  url: string
  image: string
  description: string
  applyFrom: string
  applyTo?: string
  type: string
  createdAt: string
  createdBy: string
  modifiedAt?: string
  modifiedBy?: string
}
