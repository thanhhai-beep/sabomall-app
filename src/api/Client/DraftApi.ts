import { apiClientWithAuth, apiM1Client } from "@util/Api/Client"
import { DraftOrderCommand, IOrder, IOrderUpdateParams } from "@/type/Order"

const getDraftOrders = (drafts: string[]) => {
  return apiClientWithAuth.get<IOrder>(`draft-orders/with-last-mile`, { params: { orderCodes: drafts, page: 0, size: 500 } })
}
const updateDraftOrders = async (orders: IOrderUpdateParams[]) => {
  return apiClientWithAuth.patch<IOrder>(`draft-orders/with-last-mile`, orders)
}
const createOrders = async (orders: IOrderUpdateParams[]) => {
  return apiClientWithAuth.post<IOrder[]>(`orders`, orders)
}
const createDraftOrder = async (data: DraftOrderCommand) => {
  return await apiClientWithAuth.post(`draft-orders/with-last-mile`, {
    ...data,
  })
}
const checkCoupon = async (code: string) => {
  return await apiM1Client.post(`customer/customer_coupon/check`, { code })
}

export const DraftApi = {
  getDraftOrders,
  createDraftOrder,
  updateDraftOrders,
  createOrders,
  checkCoupon,
}
