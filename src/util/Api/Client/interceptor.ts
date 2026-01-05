"use client"

import { notification } from "antd"
import { get, set } from "lodash"
import { appConfig } from "@config/app"
import { getCookie } from "@util/Cookie"

export const defaultRequestInterceptors = function (options: any) {
  set(options, ["headers", "X-Tenant"], appConfig.tenant)
  return options
}

// Dùng cái này khi muốn authorization với api
export const accessTokenRequestInterceptors = function (options: any) {
  set(options, ["headers", "Authorization"], "Bearer " + getCookie("accessToken"))
  return options
}

export const accessTokenM1RequestInterceptors = function (options: any) {
  set(options, ["headers", "Authorization"], "Bearer " + getCookie("m1AccessToken"))
  return options
}

export const accessTokenStrapiRequestInterceptors = function (options: any) {
  set(options, ["headers", "Authorization"], "Bearer " + appConfig.strapiToken)
  return options
}

// sapo
export const accessTokenSapoRequestInterceptors = function ( options: any ) {
  set( options, [ "headers", "Authorization" ], "Bearer " + getCookie( "sbmToken" ) )
  return options
}

export const defaultResponseErrorInterceptors = function (error: any) {
  if (
    get(error, "response.status") === 401 ||
    (get(error, "response.status") === 403 && (get(error, "response.status.method") === "post" || get(error, "response.status.method") === "put" || get(error, "response.status.method") === "delete"))
  ) {
    const message = {
      401: "Unauthorized",
      403: "Not Allow",
    }
    if (error?.response?.status === 401) {
      // window.location.reload()
    }
    notification.error({
      message: get(message, error?.response?.status) || error?.response?.status || "Error",
      key: "server_error",
    })
  } else if (get(error, "response.status") >= 500) {
    notification.error({
      message: "Máy chủ gặp sự cố, vui lòng thử lại sau",
      key: "server_error",
    })
  }

  return Promise.reject(error)
}
