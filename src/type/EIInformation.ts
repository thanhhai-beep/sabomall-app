export interface EIInformation {
  address: any
  invoiceName: any
  invoiceDeputy: any
  taxCode: any
  email: any
  phone: any
  note: any
  type: any
  products: EIProductInfo[]
  invoice: boolean
}

export interface EIProductInfo {
  itemId: string
  skuId: any
  productName: string
  productImgs: string[]
  quantity: number
  currency: string
  price: number
  memberPrice: any
  condition: string
  uses: string
  material: string
  spec: string
  brand: string
  origin: string
  unit: string
  note: string
}

export interface EIProviderView {
  id: string
  tenant: string
  code: any
  name: string
  imageUrl: string
  description: any
  position: number
}

export type TCategoryPartnerParams = {
  marketPlace: string
  parentId?: string | number
}

export type TCategoryPartner = {
  id?: string
  name: string
  parentCategoryId?: number
  categoryId: string | number
  children?: TCategoryPartner[]
}
