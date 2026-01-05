export interface IDataUtxnk {
  mainData: IMainDaum[]
  form: IFormDataUtxnk[]
}

export interface IMainDaum {
  itemId: string
  skuId: string
  productName: string
  productImgs: string[]
  price: number
  memberPrice: number
  currency: string
  quantity: number
  variantProperties: IVariantProperty[]
}

export interface IVariantProperty {
  id: string
  oid: any
  name: string
  originName: string
  value: string
  originValue: string
  translatedName: any
  translatedValue: any
  skuImageUrl?: string
}

export interface IFormDataUtxnk {
  itemId: string
  productName: string
  productImgs: string[]
  price: number
  memberPrice: number
  currency: string
  quantity: number
}

export interface IFormUtxnk {
  addressId: string | number
  addressDisplay: string
  products: {
    itemId: string
    skuId: string
    productName: string
    productImgs: string[]
    quantity: number
    currency: string
    price: number
  }[]
  form: {
    address: string
    invoiceName: string
    invoiceDeputy: string
    taxCode: string
    email: string
    phone: string
    note: string
    type: string
    invoice: true
    products: {
      itemId: string
      productName: string
      productImgs: string[]
      quantity: number
      currency: string
      price: number
      condition: string
      uses: string
      material: string
      spec: string
      brand: string
      origin: string
      unit: string
      note: string
    }
  }
}

export interface ISupplier {
  id: string
  tenant: string
  code: any
  name: string
  imageUrl: string
  description: any
  position: number
}

export interface ICreateNormalOrder {
  addressId: string
  couponCode?: string
  depositOnDemand: number
  code: string
}
