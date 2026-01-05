import { appConfig } from "@config/app"
import { ApiClient } from "@util/Api/Server/ApiClient"
import { accessTokenRequestInterceptors, accessTokenStrapiRequestInterceptors, defaultRequestInterceptors } from "@util/Api/Server/interceptor"

const apiClient = new ApiClient(appConfig.apiUrl)

const apiClientWithAuth = new ApiClient(appConfig.apiUrl)

const apiDotaClient = new ApiClient(appConfig.apiDota)
const apiM1Client = new ApiClient(appConfig.m1ApiUrl)
const apiM2Client = new ApiClient(appConfig.m2ApiUrl)
const apiStrapi = new ApiClient(appConfig.apiStrapi)

const apiSabominiClient = new ApiClient(appConfig.apiSaboMiniUrl)

apiClient.useInterceptorRequest(defaultRequestInterceptors)

apiClient.useInterceptorError(function (error: any) {
  console.debug("API EXCEPTION", error)
  return error
})

apiClientWithAuth.useInterceptorRequest(defaultRequestInterceptors)
apiClientWithAuth.useInterceptorRequest(accessTokenRequestInterceptors)

apiDotaClient.useInterceptorRequest(defaultRequestInterceptors)

apiM1Client.useInterceptorRequest(defaultRequestInterceptors)

apiM2Client.useInterceptorRequest(defaultRequestInterceptors)
apiStrapi.useInterceptorRequest(accessTokenStrapiRequestInterceptors)

export { apiClient, apiClientWithAuth, apiDotaClient, apiM1Client, apiM2Client, apiStrapi, apiSabominiClient }
