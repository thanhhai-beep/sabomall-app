import { IProduct } from "./Product"

export interface IProductRecommend {
  id: string
  tenant: any
  code: string
  name: string
  image: string
  url: string
  keywords: string[]
  icon: string
  type: string
  products?: IProduct[]
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  version: string
}
