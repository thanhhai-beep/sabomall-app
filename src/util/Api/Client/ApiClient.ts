"use client"

import axios, { AxiosRequestConfig } from "axios"
import { appConfig } from "@config/app"

export interface RequestOptions extends AxiosRequestConfig {}

export class ApiClient {
  static make(baseURL: string) {
    const instance = axios.create()
    instance.defaults.baseURL = baseURL
    instance.defaults.timeout = 30000
    instance.defaults.headers.common["X-tenant"] = appConfig.tenant ?? ""
    return instance
  }

  static makeDefault(baseURL: string) {
    const instance = axios.create()
    instance.defaults.baseURL = baseURL
    instance.defaults.timeout = 30000
    return instance
  }
}
