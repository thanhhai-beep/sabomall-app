import {
  ClaimQuery,
  DraftOrderUpdateCommand,
  IDetailLieferschiene,
  ILieferschiene,
  IOrderItem,
  IOrderLiefercheineFinance,
  IOrderM1Count,
  IOrderNewCount,
  IOrderQuery,
  ITransactionOrder,
  OrderCommentView,
  OrderCoupon,
  OrderReason,
  TTransactionOrder,
} from "@type/Order"
import { apiCbPayClientWithAuth, apiClientWithAuth, apiM1Client } from "@util/Api/Client"

const getListM26 = (params: IOrderQuery) => {
  return apiClientWithAuth.get<IOrderItem[]>(`orders`, {
    params: {
      ...params,
      isOnly1688Marketplace: false,
    },
  })
}

const getTotalM26 = (params: IOrderQuery) => {
  return apiClientWithAuth.get<IOrderNewCount>(`orders/count`, {
    params: {
      ...params,
      isOnly1688Marketplace: false,
    },
  })
}

const getStatistic = () => {
  return apiM1Client.get<IOrderM1Count[]>(`customer/orders/statistics`)
}

const getListM1 = (params: IOrderQuery) => {
  return apiM1Client.get(`customer/orders`, {
    params,
  })
}

const getDetailOrderM1 = (code: string) => {
  return apiM1Client.get(`customer/orders/${code}`)
}

const getDetailOrderM1Items = (code: string) => {
  return apiM1Client.get(`customer/orders/${code}/products?size=${9999}`)
}

const getDetailOrderM1Milestones = (code: string) => {
  return apiM1Client.get(`customer/orders/${code}/milestones`)
}

const getDetailOrderM1Fees = (code: string) => {
  return apiM1Client.get(`customer/orders/${code}/fees`)
}

const getPackageMilestones = (code: string) => {
  return apiM1Client.get(`customer/packages/${code}/milestones`)
}

const getDetailOrderM1Packages = (code: string) => {
  return apiM1Client.get(`customer/orders/${code}/packages`, {
    params: {
      page: 0,
      size: 1000,
      sort: "createdAt:DESC",
    },
  })
}

const getDetailOrderM26 = (code: string) => {
  return apiClientWithAuth.get(`/orders/${code}`)
}

const getDetailOrderNewM26 = (code: string) => {
  return apiClientWithAuth.get(`/orders/with-last-mile/${code}`)
}

const updateOrderDetailM26 = (code: string, params: DraftOrderUpdateCommand) => {
  return apiClientWithAuth.put(`/orders/${code}`, { ...params })
}
const getClaimOrderM1 = (code: string, params: ClaimQuery) => {
  return apiM1Client.get(`/customer/canines/claims/orderCode/${code}`, { params })
}

const getOrderM1Comments = (code: string, filter: { page: number; size: number }) => {
  return apiM1Client.get<OrderCommentView[]>(`customer/orders/${code}/comments`, {
    params: {
      sort: "timestamp:DESC",
      ...filter,
    },
  })
}

const getTransactionHistoryOrder = (params: { code: string; walletCode: string }) => {
  return apiCbPayClientWithAuth.get<ITransactionOrder[]>(`/customer/${params?.code}/financial`, { params: { walletCode: params?.walletCode } })
}

const createOrderM1Comments = (code: string, payload: FormData) => {
  return apiM1Client.post<OrderCommentView>(`customer/orders/${code}/comments`, payload)
}

const cancelOrderUtxnk = (code: string, payload: any) => {
  return apiClientWithAuth.patch(`orders/${code}/customer`, payload)
}

const cancelOrder = (code: string, payload: any) => {
  return apiClientWithAuth.patch(`orders/${code}/customer`, payload)
}

const getCancelReason = () => {
  return apiClientWithAuth.get<OrderReason[]>(`categories/reason_cancellation`)
}

const getListMidMileM26 = () => {
  return apiClientWithAuth.get("/mid-mile-mapping")
}

const getConfirmReceived = (code: string) => {
  return apiM1Client.post(`/customer/orders/${code}/confirm`)
}

const getOrderCoupons = (code: string) => {
  return apiM1Client.get<OrderCoupon[]>(`/customer/orders/${code}/coupons`)
}

const getOrderLieferschiene = (code: string) => {
  return apiClientWithAuth.get<ILieferschiene[]>(`orders/${code}/lieferscheine`)
}

const getOrderLieferschieneDetail = (params: { code: string; lieferCode: any }) => {
  return apiClientWithAuth.get<IDetailLieferschiene[]>(`orders/${params?.code}/lieferscheine/${params?.lieferCode}`)
}

const getOrderLiefercheineFinance = (code: string) => {
  return apiClientWithAuth.get<IOrderLiefercheineFinance>(`/orders/${code}/fees`)
}

const reBuy = (code: string, payload: { force: boolean }) => {
  return apiClientWithAuth.post(`orders/${code}/re-buy`, payload)
}

const getOrderDomesticTransportsFee = (code: string) => {
  return apiClientWithAuth.get<TTransactionOrder>(`/orders/${code}/detail`)
}

export const OrderApi = {
  cancelOrder,
  getCancelReason,
  getDetailOrderNewM26,
  getListM26,
  getTotalM26,
  getStatistic,
  getListM1,
  getDetailOrderM1,
  getDetailOrderM1Items,
  getDetailOrderM1Milestones,
  getDetailOrderM1Fees,
  getDetailOrderM1Packages,
  getDetailOrderM26,
  updateOrderDetailM26,
  getPackageMilestones,
  getClaimOrderM1,
  getOrderM1Comments,
  createOrderM1Comments,
  cancelOrderUtxnk,
  getListMidMileM26,
  getConfirmReceived,
  getOrderCoupons,
  getTransactionHistoryOrder,
  getOrderLieferschiene,
  getOrderLieferschieneDetail,
  getOrderLiefercheineFinance,
  reBuy,
  getOrderDomesticTransportsFee,
}
