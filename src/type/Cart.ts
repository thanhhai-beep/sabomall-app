export interface IMerchant {
  totalValue: number
  orderItems: any
  supplier: string
  products: IProduct[]
  marketplace: string
  totalSku: number
  merchantShippingCost: number
  id: string
  supplierId: string
  remark: string
  services: string[]
  code: string
  depositOnDemand: number
  draftOrderCode: string
  skus: string[]
  orderFees: any[]
  checked?: boolean
  supplierTranslated: any
  /**
   * Phí vận chuyển nội địa Trung Quốc (đơn vị tiền đang chọn, mặc định VND)
   */
  carriagePrice: number

  /**
   * Phí vận chuyển nội địa Trung Quốc (CNH)
   */
  carriagePriceOrigin: number
}
export interface IProduct {
  id: string
  oid: null | string
  tenant: null | string
  campaign: null | string
  name: null | string
  image: null | string
  featuredImage: null | string
  url: null | string
  quantityProductSold: null | number
  msrp: null | number
  monthSold: null | number
  salePrice: null | number
  position: null | number
  type: null | string
  createdAt: null | string
  createdBy: null | string
  modifiedAt: null | string
  modifiedBy: null | string
  version: null | number
  itemId: null | string
  images: null | string
  title: null | string
  skus: Array<ISku>
  checked?: boolean
  minOrderQuantity: number
  pricePolicy?: string
  batchSize?: number
  weight?: number
}

export interface ISku {
  createdAt: string
  createdBy: string
  modifiedAt: string | null
  modifiedBy: string | null
  id: string
  checked?: boolean
  tenant: string
  username: string
  itemId: string
  skuId: string
  productId: string
  inventory: string
  quantity: number
  images: string
  msrp: number
  msrpPolicy: boolean
  price: number
  consignPrice: number
  currency: string
  status: string | null
  attributes: string
}
