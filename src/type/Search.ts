import { IProduct } from "./Product"

export type DataProductSearch = {
  pages: {
    data: IProduct[]
    pageCount: number
    pageNumber: number
  }[]
  pageParams: any
}
export type ProductSearchRequestParam = {
  keyword?: string
  sort?: string
  priceStart?: number
  priceEnd?: number
  certifiedFactory?: boolean
  dfSalePrice?: boolean
  dfLowPrice?: boolean
  shipIn48Hours?: boolean
  shipIn24Hours?: boolean
  totalEpScore?: string
  page?: number
  size?: number
  type?: string
  imageId?: string
  supplierId?: string
  isFromTheSameSupplier?: boolean
  categoryId?: number
}

export type TSupplierRepresentative = {
  id: string
  name: string
  avatar: string
  detailUrl: string
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
}

export type TSupplier = {
  id: string
  tenant: string
  name: string
  marketplace: string
  supplierRepresentative: TSupplierRepresentative | null
}

export type TSearchCategory = {
  categoryId: number
  chineseName: string
  translatedName: string
  language: string
  child: TSearchCategory[]
  leaf: string
  level: string
  parentCateId: number
}
