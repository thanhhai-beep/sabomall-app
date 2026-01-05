import { Policy } from "@type/Policy"
import { apiClientWithAuth } from "@util/Api/Server"
import { RequestOptions } from "@util/Api/Server/ApiClient"

const getPolicy = async (config?: RequestOptions) => {
  try {
    return await apiClientWithAuth.get<Policy>(`policy`, config)
  } catch (error) {
    return null
  }
}

const updatePolicy = () => {
  return apiClientWithAuth.patch(`policy`, {
    policyVersion: null,
  })
}

export const PolicyApi = {
  getPolicy,
  updatePolicy,
}
