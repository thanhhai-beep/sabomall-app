export interface OrderView {
  id: string
  avatar: string
  image: string
  tenant: string
  code: string
  customer: string
  status: string
  totalValue: number
  totalQuantity: number
  shippingLine: boolean
  cashbackExpirationDate: string
  cashback: boolean
  cashbackValue: number
  merchantShippingCostOrigin: number
  merchantShippingCost: number
  membershipDiscount: number
  paymentMethod: null
  timestamp: string
  orderItems: OrderItem[]
  services: string[]
  addressId: string
  mappedProject: string
  mappedM1Customer: null
  mappedOrders: null
  achieved: boolean
  supplier: string
  supplierId: string
  supplierTranslated?: string
  addressDisplay: null
  remark: null
  m1OrderInfo: string
  depositOnDemand: number
  lastChangeOrder: string
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  version: null
  couponCode: null | string
  m1DraftOrderId: null
  eiInfo: null | string
  hsCode: string
  totalTrackingNumbers: number
  sumPayment: number
  sumCarriage: number
  memberDiscount: number
  internationalShippingFee: number
  depositOnDemandFee: number
  totalCouponDiscountFee: number
  emdAmount: number
  initialCapital: number
  totalFee: number
  eiOrder: boolean
  order: boolean
  grandTotal: number
  totalPaid: number
  orderedQuantity: number
  totalUnpaid: number
  vietnamDomesticShippingFee: number
  marketplace: string
}

export enum LocationCode {
  VN = "VN",
  CN = "CN",
}

export interface OrderItem {
  id: string
  tenant: string
  customer: string
  orderCode: string
  itemId: string
  name: string
  originName: string
  skuId: string
  inventory: string
  quantity: number
  image: string
  msrpOrigin: number
  msrp: number
  priceOrigin: number
  price: number
  currency: string
  attributes: string
  totalValue: number
  minQuantity: number
  marketplace: string
  pricePolicies: string
  msrpPolicy: boolean
  sku: string
  wholeSalePrice: number
  wholeSalePriceOrigin: number
  memberPrice: number
  memberPriceOrigin: number
  specId: string
  productImages: string[]
  consignPriceOrigin: null
  consignPrice: null
  weight: number
  initialCapital: number
}

export interface IOrder {
  orderViews: OrderView[]
  totalInventoryValue: number
  totalImportFee: number
  depositOnDemandFee: number
  totalCouponDiscountFee: number
  discountCode: null
  totalPayment: number
  totalPaymentThisTime: number
  remainingAmount: number
}

export interface IOrderUpdateParams {
  addressId: number
  depositOnDemand: number
  code: string
  services: string[]
  couponCode: string | null
}
export interface ICreateOrderParams {
  addressId: number
  depositOnDemand: number
  code: string
  services: string[]
  skus: string[]
  remark: string
  couponCode: string | null
}
export interface IM1OrderInfo {
  id: string
  timestamp: null | number
  emdAmount: number
  emdPercent: number
  merchants: null | any // Replace 'any' with the appropriate type
  services: { code: string }[]
  fees: {
    type: string
    service: string | null
    provisionalAmount: number
  }[]
}
export interface IAttribute {
  id: null | any
  oid: null | any
  name: string
  skuImageUrl?: string
  value: string
  translatedName: null | any
  translatedValue: null | any
}
export interface IOrderItem {
  id: string
  tenant: string
  customer: string
  orderCode: string
  itemId: string
  name: string
  originName: string
  skuId: string
  inventory: string
  quantity: number
  image?: any
  msrpOrigin: number
  msrp: number
  priceOrigin: number
  price: number
  currency: string
  attributes: string
  totalValue: number
  minQuantity: number
  marketplace: string
  pricePolicies: string
  msrpPolicy: boolean
  sku: string
  wholeSalePrice: number
  wholeSalePriceOrigin: number
  memberPrice: number
  memberPriceOrigin: number
  specId: string
  productImages: string[]
  consignPriceOrigin: number
  consignPrice: number
  eiOrder: boolean
  merchantShippingCostOrigin: number
  merchantShippingCost: number
  depositOnDemand: number
  supplierId: string
}

export interface IOItem {
  quantity: number
  price: number
  msrpOrigin: number
  priceOrigin: number
  attributes?: string
  inventory?: string
  id: string
  name: string
  oid?: string
  itemId?: string
}

export interface IOrderQuery {
  keyword?: string
  orderCodes?: string[]
  sort?: string
  page?: number
  size?: number
  type?: string
  status?: string
  statuses?: string
}
export interface IOrderNewCount {
  totalCount: number
}
export interface IOrderM1Count {
  status: string
  total: number
}

export interface OrderCommentCreateCommand {
  payload: FormData | any
}

export interface OrderCommentView {
  id: string
  orderCode: string
  customer: string
  content: string
  attachments: { name: string; type: string; url: string; hash: string }[]
  author: {
    staff: any
    avatar: string
    fullname?: string
    username: string
    nickname?: string
    phone: number | string
    email: string
  }
  timestamp: string
}

export interface OrderServiceView {}

export interface DraftOrderCommand {
  skus: string[]
  addressId?: number | string
  depositOnDemand: number
}

export interface DraftOrderUpdateCommand {
  code: string
  remark?: string
  services: string[]
  depositOnDemand?: number
  addressId?: string
  address?: string
}

export interface IDataOrderInfinity {
  pages: {
    data: IOrder[]
    pageCount: number
    pageNumber: number
  }[]
  pageParams: any
}

export interface OrderStatusView {
  code: string
  name: string
  position: number | undefined | null
  enabled: boolean | undefined | null
  color: string | undefined | null
  description: string | undefined | null
}

export interface IOrderItem {
  totalPaid: number
  code: string
  orderItems: IOItem[]
  status: "NEW" | "INITIALIZE"
  id: string
  timestamp: string
  totalValue: number
  supplier?: string
  merchantName?: string
  grandTotal?: number
  merchantShippingCost: number
  orderedQuantity?: number
  totalM1Fee?: number
  exchangeRate: number
  totalFee?: number
  image?: any
  totalQuantity?: number
  avatar?: string
  exchangedTotalValue?: any
  totalUnpaid?: any
  actualWeight?: any
  totalPackages?: any
  services?: any
}
export interface IOItem {
  quantity: number
  price: number
  msrpOrigin: number
  priceOrigin: number
  attributes?: string
  inventory?: string
  id: string
  name: string
  oid?: string
  itemId?: string
}

export interface IOrderQuery {
  keyword?: string
  sort?: string
  page?: number
  size?: number
  type?: string
  status?: string
  code?: string
  query?: string
}
export interface IOrderNewCount {
  totalCount: number
}
export interface IOrderM1Count {
  status: string
  total: number
}

export interface OrderCommentCreateCommand {
  payload: FormData | any
}

export interface OrderCommentView {
  id: string
  orderCode: string
  customer: string
  content: string
  attachments: { name: string; type: string; url: string; hash: string }[]
  author: {
    staff: any
    avatar: string
    fullname?: string
    username: string
    nickname?: string
    phone: number | string
    email: string
  }
  timestamp: string
}

export interface OrderServiceView {}

export interface DraftOrderCommand {
  skus: string[]
  addressId?: number | string
  address?: string
}

export interface DraftOrderUpdateCommand {
  code: string
  remark?: string
  services: string[]
  depositOnDemand?: number
  addressId?: string
  address?: string
}

export interface ClaimQuery {
  page: number
  size: number
  sort: string
}

export interface IClaim {
  id: string
  tenant: string
  project: string
  code: string
  name: string
  description: any
  relatedOrder: string
  relatedProduct: any
  suggest: any
  inspectionService: boolean
  thumbnail: string
  assignmentView: any
  reasonView: ReasonViewClaim
  solutionView: SolutionViewClaim
  notReceived: any
  rating: any
  ratingComment: any
  attachments: any[]
  archived: boolean
  archiveAt: any
  deadline: any
  estimatedRefundValue: any
  publicStateNewView: PublicStateNewViewClaim
  stateView: any
  totalRefund: any
  ticketType: string
  komodoComplaintCreateUrl: any
  orderDetailUrl: any
  createdAt: string
  processingAt: any
  acceptedAt: any
  refundedAt: any
  rejectedAt: any
  owner: string
}

export interface ReasonViewClaim {
  tenant: string
  project: string
  code: string
  name: string
}

export interface SolutionViewClaim {
  tenant: string
  project: string
  subject: string
  code: string
  name: string
}

export interface PublicStateNewViewClaim {
  id: string
  code: string
  name: string
  description: string
  color: string
  sort: number
  lastState: boolean
  language: any
}

export interface OrderReason {
  id: string
  tenant: string
  code: string
  name: string
  description: string | null
  position: number
}

export interface OrderCoupon {
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  code: string
  title: string
  description: string
  image: string
  termsAndConditions: any
  validFrom: string
  validTo: string
  applyScope: any
  remaining: string | number | undefined | null
  customerLimit: string | number | undefined | null
  limit: string | number | undefined | null
  maxValue: string | number | undefined | null
}
export interface ITransactionOrder {
  txid: string
  externalType: string
  amount: number
  currency: string
  transactionFee: number
  nominalTimestamp: string
  transactionStatus: string
  paymentMethod?: string
  transactionAmount?: number
  totalTransactionAmount?: number
}

export interface ILieferschiene {
  lieferCode: string
  status: string
  issueDate: string
  totalWeight: number
  totalAmount: number
}

export interface IDetailLieferschiene {
  orderCode: string
  packageDetailViews: {
    packageCode: string
    weight: string
  }[]
  totalUnpaid: number
  codFee: number
  lastmite: number
}

export interface IOrderLiefercheineFinance {
  tenant?: string
  orderCode?: string
  liefercheine?: boolean
  codFee?: number
  lastmite?: number
}

export interface IMarketplace {
  createdAt: string
  createdBy: string
  modifiedAt: string
  modifiedBy: string
  id: string
  code: string
  name: string
  description: string
  image: string
  url: string
  currency: string
  orderValueThreshold: string
}

export type TTransactionOrder = {
  merchantShippingCostOrigin: number
  merchantShippingCost: number
  sumCarriage: number
}
