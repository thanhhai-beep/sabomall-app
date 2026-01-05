import { TSupplierRepresentative } from "./Search"

export type ProductDetailRequestParam = {
  id: any
}
export interface IProductDetail {
  id: any
  marketplace: string
  oid: string
  merchant: IMerchant
  url: string
  name: string
  description: string
  DeliveryTimeMapping: string
  detail: any
  featuredImage: any
  productImages: string[]
  stock: any
  totalSold: any
  msrp: any
  salePrice: any
  invoicePrice: any
  currency: string
  productSaleInfoView: IProductSaleInfoView
  totalRates: any
  skus: ISku[]
  tenant: string
  customer: any
  repurchaseRate: any
  monthSold: any
  mainVideo: string
  detailVideo: any
  isJxhy: boolean
  sellerOpenId: string
  minOrderQuantity: number
  productAttributes: IProductAttribute[]
  productShippingInfo: IProductShippingInfo
  categoryId: string
  categoryName: any
  soldOut: any
  sellerDataInfo: {
    tradeMedalLevel: string
    compositeServiceScore: string
    logisticsExperienceScore: string
    disputeComplaintScore: string
    offerExperienceScore: string
    consultingExperienceScore: string
  }
  batchSize?: number
}

export interface IMerchant {
  id: string
  marketplace: any
  oid: any
  url: any
  name: string
  company: any
  locations: any
  avatar: any
  totalSold: any
  translatedName: any
  translatedCompany: any
  translatedLocation: any
  official: any
  age: any
  loyaltyRate: any
  overallRating: any
  productRating: any
  serviceRating: any
  deliveryRating: any
  timestamp: any
  tenant: any
  customer: any
  supplierRepresentative: TSupplierRepresentative
}

export interface IProductSaleInfoView {
  amountOnSale: number
  pricePolicyViews: IPricePolicyView[]
}

export interface IPricePolicyView {
  minQuantity: number
  salePrice: number
}

export interface ISku {
  oid: string
  name: any
  image: string
  stock: number
  batchSize: any
  msrp: number
  salePrice: number
  invoicePrice: any
  currency: string
  pricePolicies: any
  variantProperties: IVariantProperty[]
}

export interface IVariantProperty {
  id: string
  oid: any
  name: string
  value: string
  translatedName: any
  translatedValue: any
  skuImageUrl?: string
}

export interface IProductAttribute {
  attributeId: string
  attributeName: string
  value: string
  attributeNameTrans: string
  valueTrans: string
}

export interface IProductShippingInfo {
  sendGoodsAddressText: string
  shippingTimeGuarantee: string
}

export interface IDataAddToCart {
  itemId?: string
  skus?: any[]
}

export interface ISellerInfo {
  id: string
  tenant: string
  code: string
  name: string
  icon: string
}
