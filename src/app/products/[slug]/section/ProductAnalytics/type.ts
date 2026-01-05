import { IProductDetail } from "@type/ProductDetail"

interface IProductAnalyticCountry {
  "7_days": number | null
  "30_days": number | null
  all: number | null
}

export interface IProductAnalytic {
  productImages: string | null
  stock: number | null
  categoryId_vn: string[] | number[]
  categoryId_cn: string | number
  weight: number | null
  vietnam: IProductAnalyticCountry
  china: IProductAnalyticCountry
}

export interface IDataAnalytic extends Partial<Pick<IProductDetail, "productImages" | "skus" | "totalSold" | "categoryId" | "salePrice" | "productSaleInfoView" | "soldOut">> {}
