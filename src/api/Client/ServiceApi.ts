import { apiM1Client } from "@util/Api/Client"
import { IService } from "@/type/Service"

const getServices = async () => {
  return await apiM1Client.get<IService[]>(`/categories/order_services`, { params: { page: 0, size: 9999 } })
}

export const ServiceApi = {
  getServices,
}
