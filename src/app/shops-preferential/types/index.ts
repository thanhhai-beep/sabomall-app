export type TShopPreferential = {
  id: string
  tenant: string
  productLink1688: string
  shopId: string
  shopName: string
  shopAvatar: string
  category: number
  categoryName: string
  dealer: string
  discountType: string
  discountRate: number
  customerDiscountRate: number
  dealerCommissionRate: number
  marketingPartnerCommissionRate: number
  otherCommissionRate: number
  shopStatus: string
  note: string
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
}

export type ShopDiscountParams = {
  sort?: string
  page?: number
  size?: number
  category?: number
}
