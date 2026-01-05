import { SupporterRoleView, SupporterView } from "@/type/Staff"
import { apiClientWithAuth } from "@/util/Api/Client"

const getSupporters = () => {
  return apiClientWithAuth.get<SupporterView[]>(`/support-staff`)
}

const getSupporterRoles = () => {
  return apiClientWithAuth.get<SupporterRoleView[]>(`/support-staff-roles`)
}

export const supporterApi = {
  getSupporters,
  getSupporterRoles,
}
