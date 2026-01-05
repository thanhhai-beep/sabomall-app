import { apiClientWithAuth, apiM1Client, apiM2Client } from "@util/Api/Client"
import { ICustomerConfig, ITenant } from "@/type/Tenant"

const getTenantsCurrent = async () => {
  return await apiM2Client.get<ITenant>(`/tenants/current`)
}
const getCustomerConfig = async () => {
  return await apiClientWithAuth.get<ICustomerConfig>(`/customer_config`)
}

const getTenantsCurrentM1 = async () => {
  return await apiM1Client.get<ITenant>(`/tenants/current`)
}

export const TenantApi = {
  getTenantsCurrent,
  getCustomerConfig,
  getTenantsCurrentM1,
}
