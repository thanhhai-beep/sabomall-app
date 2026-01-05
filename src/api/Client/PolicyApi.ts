import { Policy } from "@type/Policy"
import { apiClient, apiClientWithAuth } from "@util/Api/Client"
import { RequestOptions } from "@util/Api/Client/ApiClient"

const getPolicy = async (config?: RequestOptions) => {
  try {
    return await apiClient.get<Policy>(`policy`, config)
  } catch (error) {
    return null
  }
}

const updatePolicy = () => {
  return apiClientWithAuth.patch(`policy`, {
    policyVersion: null,
  })
}

const updatePolicyShowMandate = (data: boolean) => {
  return apiClientWithAuth.put(`policy`, {
    showMandate: data,
  })
}

const getPolicyShowMandate = () => {
  return apiClientWithAuth.get("policy")
}

export const PolicyApi = {
  getPolicy,
  updatePolicy,
  updatePolicyShowMandate,
  getPolicyShowMandate,
}
