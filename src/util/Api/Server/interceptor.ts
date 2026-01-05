import { set } from "lodash"
import { cookies } from "next/headers"
import { appConfig } from "@config/app"

export const defaultRequestInterceptors = function (options: any) {
  set(options, ["headers", "X-Tenant"], appConfig.tenant)
  return options
}

// Dùng cái này khi muốn authorization với api
export const accessTokenRequestInterceptors = function (options: any) {
  set(options, ["headers", "Authorization"], "Bearer " + cookies().get("accessToken")?.value)
  return options
}

export const accessTokenM1RequestInterceptors = function (options: any) {
  set(options, ["headers", "Authorization"], "Bearer " + cookies().get("m1AccessToken")?.value)
  return options
}

export const accessTokenStrapiRequestInterceptors = function (options: any) {
  set(options, ["headers", "Authorization"], "Bearer " + appConfig.strapiToken)
  return options
}
