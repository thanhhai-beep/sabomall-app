import { ISellerInfo, ISku } from "./ProductDetail"

export interface IProduct {
  id?: null | string
  oid?: null | string
  tenant?: null | string
  campaign?: null | string
  name?: null | string
  image?: null | string
  featuredImage?: null | string
  url?: null | string
  quantityProductSold?: null | number
  msrp?: null | number
  monthSold?: null | number
  salePrice?: null | number
  position?: null | number
  type?: null | string
  createdAt?: null | string
  createdBy?: null | string
  modifiedAt?: null | string
  modifiedBy?: null | string
  version?: null | number
  itemId?: null | string
  images?: null | string
  title?: null | string
  skus?: null | Array<ISku>
  sellerInfo?: ISellerInfo
  price?: null | number
}

export interface IDataProductInfinity {
  pages: {
    data: any
    pageCount: number
    pageNumber: number
  }[]
  pageParams: any
}

export interface IProductRecommendResponse {
  code: string
  createdAt: string
  createdBy: string
  icon: string
  id: string
  image: string
  keywords: string[]
  modifiedAt: string
  modifiedBy: string
  name: string
  products: IProduct[]
  tenant: string
  type: string
  url: string
  version: number
}

export interface IProductRecommendParams {
  type: string
  offset: number
  limit: number
}

export type TProductGsa = {
  itemId: string
  name: string
  translateName: string
  image: string
  sort: number
  buyerNum: number
  soldOut: number
  price?: null | number
  salePrice: null | number
  featuredImage: null | string
  id: null | string
  oid?: null | string
}
