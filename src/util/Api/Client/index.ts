"use client"

import { appConfig } from "@config/app"
import { ApiClient } from "@util/Api/Client/ApiClient"
import {
  accessTokenM1RequestInterceptors,
  accessTokenRequestInterceptors,
  accessTokenSapoRequestInterceptors,
  accessTokenStrapiRequestInterceptors,
  defaultRequestInterceptors,
  defaultResponseErrorInterceptors,
} from "@util/Api/Client/interceptor"

const apiClient = ApiClient.make(appConfig.apiUrl)
const apiClientWithAuth = ApiClient.make(appConfig.apiUrl)
const apiCbPayClientWithAuth = ApiClient.make(appConfig.apiCbPay)
const apiDotaClient = ApiClient.make(appConfig.apiDota)
const apiM1Client = ApiClient.make(appConfig.m1ApiUrl)
const apiM2Client = ApiClient.make(appConfig.m2ApiUrl)
const apiGsaBi = ApiClient.make(appConfig.apiGsaBi)
const apiStrapi = ApiClient.makeDefault(appConfig.apiStrapi)
const apiSabomini = ApiClient.make(appConfig.apiSaboMiniUrl)
const apiSabominiWithAuth = ApiClient.make( appConfig.apiSaboMiniUrl )

apiClient.interceptors.request.use(defaultRequestInterceptors)
apiClient.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

apiClientWithAuth.interceptors.request.use(defaultRequestInterceptors)
apiClientWithAuth.interceptors.request.use(accessTokenRequestInterceptors)
apiClientWithAuth.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

apiCbPayClientWithAuth.interceptors.request.use(defaultRequestInterceptors)
apiCbPayClientWithAuth.interceptors.request.use(accessTokenRequestInterceptors)
apiCbPayClientWithAuth.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

apiM1Client.interceptors.request.use(defaultRequestInterceptors)
apiM1Client.interceptors.request.use(accessTokenM1RequestInterceptors)

apiDotaClient.interceptors.request.use(defaultRequestInterceptors)
apiDotaClient.interceptors.request.use(accessTokenRequestInterceptors)
apiDotaClient.interceptors.response.use(undefined, defaultResponseErrorInterceptors)
apiDotaClient.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

apiM2Client.interceptors.request.use(defaultRequestInterceptors)
apiM2Client.interceptors.request.use(accessTokenRequestInterceptors)

apiStrapi.interceptors.request.use(accessTokenStrapiRequestInterceptors)
apiStrapi.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

apiSabomini.interceptors.request.use( defaultRequestInterceptors )
apiSabomini.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

apiSabominiWithAuth.interceptors.request.use(defaultRequestInterceptors)
apiSabominiWithAuth.interceptors.request.use(accessTokenSapoRequestInterceptors)
apiSabominiWithAuth.interceptors.response.use(undefined, defaultResponseErrorInterceptors)

export { apiClient, apiClientWithAuth, apiDotaClient, apiM1Client, apiM2Client, apiCbPayClientWithAuth, apiGsaBi, apiStrapi, apiSabomini, apiSabominiWithAuth }
