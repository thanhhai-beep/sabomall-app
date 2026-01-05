import { IProduct } from "./Product"

export interface ICampaign {
  id: null | string
  tenant: null | string
  code: null | string
  name: null | string
  image: null | string
  url: null | string
  applyStart: null | string
  applyEnd: null | string
  icon: null | string
  keywords?: string[]
  products: IProduct[]
  createdAt: null | string
  createdBy: null | string
  modifiedAt: null | string
  modifiedBy: null | string
  version: null | number
}
