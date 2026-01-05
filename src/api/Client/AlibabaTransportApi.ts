import { AlibabaMilestoneView, AlibabaTransportView } from "@/type/AlibabaTransport"
import { apiClient, apiClientWithAuth } from "@/util/Api/Client"

const getTransportTracking = (code: string) => {
  return apiClientWithAuth.get<AlibabaTransportView[]>(`/orders/${code}/alibaba/transports`)
}

const getTransportMilestones = () => {
  return apiClient.get<AlibabaMilestoneView[]>(`/categories/logistic_trade`)
}

export const alibabaTransportApi = {
  getTransportTracking,
  getTransportMilestones,
}
