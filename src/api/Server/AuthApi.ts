import { AccessToken } from "@type/AccessToken"
import { Profile } from "@type/Profile"
import { apiDotaClient } from "@util/Api/Server"
import { apiClient } from "@util/Api/Server"
import { RequestOptions } from "@util/Api/Server/ApiClient"

const profile = async (config?: RequestOptions) => {
  return await apiDotaClient.get<Profile>("/profile", undefined, config)
}

const getAccessToken = async (config?: RequestOptions) => {
  return await apiClient.get<AccessToken>("/access-token", undefined, config)
}

export const AuthApi = {
  getAccessToken,
  profile,
}
