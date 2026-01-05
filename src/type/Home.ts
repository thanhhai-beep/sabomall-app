import { IProduct } from "./Product"

export interface IParamStrapiDefault {
  [key: string]: string | undefined | number
}

export type DataHomeProductSuggest = {
  pages: {
    data: IProduct[]
    pageCount: number
    pageNumber: number
  }[]
  pageParams: any
}
export type ProductSuggestRequestParam = {
  page?: number
  size?: number
  isFromTheSameSupplier?: boolean
  categoryId?: string
  supplierId?: string
}

export type TProductGsaRankType = "anchorHot" | "anchorNew" | "anchorRecommend" | "VNHot" | "VNTrend"

export type TProductGsaParams = {
  categoryId?: string | number
  rankType?: TProductGsaRankType
  limit?: number
  isSelected?: boolean
}
