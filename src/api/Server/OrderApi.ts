import { apiClientWithAuth } from "@util/Api/Server"
import { IOrder, IOrderNewCount, IOrderQuery } from "@/type/Order"

const getListM26 = (params: IOrderQuery) => {
  return apiClientWithAuth.get<IOrder[]>(`orders`, {
    params: {
      ...params,
      isOnly1688Marketplace: false,
    },
  })
}
const getTotalM26 = () => {
  return apiClientWithAuth.get<IOrderNewCount>(`orders/count`, {
    params: { status: "NEW", isOnly1688Marketplace: false },
  })
}

export const OrderApi = {
  getListM26,
  getTotalM26,
}
