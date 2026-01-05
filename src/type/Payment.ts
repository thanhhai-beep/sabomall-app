export interface IPaymentMethod {
  id: string
  tenant?: string
  code: string
  name: string
  description: string | null
  enable: boolean
  createdAt?: string
  createdBy?: string
  modifiedAt?: string
  modifiedBy?: string
}

export enum PaymentMethod {
  CK = "ck",
  ONEPAY = "ck-onepay",
}
export interface IErrorDetails {
  numberOfEntriesRemaining: string
}

export interface IErrorPassCode {
  id: string
  error: string
  message: string
  errorDetails: IErrorDetails
}
export interface IPaymentParams {
  currency: string
  orderCodes: string[]
  paymentMethod: string
  amount?: string
  type: string
  isNewPayment?: boolean
}
export interface BankInfo {
  image: string
  bankName: string
  accountNumber: string
  accountName: string
  note: string
  bankCode: string
}
export interface IQRCode {
  bankInfo: BankInfo
  username: string
}
export interface IPaymentResult {
  tenant: string
  customer: string
  paymentMethod: string
  content: null | string
  orderCode: string
  totalPayment: number
  totalAmount: number
  remainAmount: number
  emdPercent: number
  orderMerges: string[]
  mappedOrderCodes: string[]
  currency: null | string
}
export interface IPayment {
  tenant: string
  customer: string
  paymentMethod: string
  content: string
  orderCode: string
  emdPercent?: number
  totalPayment: number
  totalAmount: number
  remainAmount: number
  orderMerges: string[]
  mappedOrderCodes: string[]
}
export interface IPaymentCPResult {
  statusCode: string
  message: string
  data: {
    successOrders: string[]
    failOrders: string[]
    successM1Orders: string[]
    failM1Orders: string[]
  }
}
export interface IFeePolice {
  min: number
  max: number
  rate: number | null
  defaultFee: number
  useRate: boolean
}
export interface IOrder {
  totalUnpaid: string | number
  totalPaid: string | number
  id: string
  avatar: null | string
  tenant: string
  code: string
  customer: string
  status: string
  image?: string
  totalValue: number
  totalFee?: number
  achieved: boolean
  totalQuantity: number
  totalM1Fee?: number
  merchantShippingCost?: number
  paymentMethod: null | string
  timestamp: string
  orderItems: IOrderItem[]
  services: null | any
  addressId: string
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  version: null | any
  order: boolean
}

interface IOrderItem {
  id: string
  tenant: string
  customer: string
  orderCode: string
  itemId: string
  skuId: string
  inventory: string
  quantity: number
  image: null | string
  msrp: number
  price: number
  currency: string
  attributes: string
  totalValue: number
}

export interface IPaymentMethodParams {
  currency: string
}
