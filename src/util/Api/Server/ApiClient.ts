import { cloneDeep, isPlainObject } from "lodash"
import queryString from "query-string"

export type RequestOptionParam = { [key: string]: any }

export interface RequestOptions extends RequestInit {
  baseURL?: string
  params?: RequestOptionParam
  data?: any
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
}

export type InterceptorRequestHandler = (options: RequestOptions) => RequestOptions

export type InterceptorResponseHandler = (response: any) => any

export type InterceptorResponseErrorHandler = (error: any) => any

export type ResponseHeaders = {
  [key: string]: any
}

export type ResponseTemplate<T = any> = {
  data: T
  headers: ResponseHeaders
  status: number
  statusText: string
  config: RequestOptions
  url: string
}

export class ApiClient {
  private readonly baseURL: string

  private interceptorRequestHandlers: InterceptorRequestHandler[] = []

  private interceptorResponseHandlers: InterceptorResponseHandler[] = []

  private interceptorResponseErrorHandlers: InterceptorResponseHandler[] = []

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  async request<T = any>(url: string, options?: RequestOptions) {
    let params
    if (options?.params) {
      params = queryString.stringify(options.params)
    }

    if (!url.startsWith("http") && !url.startsWith("https")) {
      if (options?.baseURL) {
        url = options.baseURL + (url.startsWith("/") ? url : `/${url}`)
      } else {
        url = this.baseURL + (url.startsWith("/") ? url : `/${url}`)
      }
    }

    let newOptions = { ...options }

    if (options?.data) {
      if (options.data instanceof FormData) {
        newOptions.headers = {
          ...options.headers,
          "Content-Type": "multipart/form-data",
          Accept: "application/json, text/plain, */*",
        }
      } else if (isPlainObject(options.data)) {
        newOptions.headers = {
          ...options.headers,
          "Content-Type": "application/json",
          Accept: "application/json, text/plain, */*",
        }

        newOptions.body = JSON.stringify(options.data)
      }
    }

    newOptions = this.processInterceptorRequest(newOptions)

    delete newOptions.params

    const response = await fetch(url + (params ? `?${params}` : ""), {
      method: options?.method || "GET",
      ...newOptions,
    })

    // network error in the 4xx–5xx range
    if (!response.ok) {
      const errorDetail = {
        request: {
          url,
          ...options,
        },
        response: {
          status: response.status,
          statusText: response.statusText,
          data: response.statusText ? JSON.stringify(response.statusText) : null,
        },
      }
      const error = new Error(`${response.status}: ${response.statusText}`)

      this.catchException(error)

      throw {
        error,
        ...errorDetail,
      }
    }

    return response
      .json()
      .then((json) => this.processInterceptorResponse<T>(json, response, newOptions))
      .catch((error) => {
        error = this.catchException(error)
        throw error
      })
  }

  get<T>(url: string, params?: RequestOptionParam, options?: RequestOptions) {
    return this.request<T>(url, {
      method: "GET",
      params: params,
      ...options,
    })
  }

  post<T>(url: string, data?: any, options?: RequestOptions) {
    return this.request<T>(url, {
      method: "POST",
      data,
      ...options,
    })
  }

  put<T>(url: string, data?: any, options?: RequestOptions) {
    return this.request<T>(url, {
      method: "PUT",
      data,
      ...options,
    })
  }

  patch<T>(url: string, data?: any, options?: RequestOptions) {
    return this.request<T>(url, {
      method: "PATCH",
      data,
      ...options,
    })
  }

  delete<T>(url: string, params?: RequestOptionParam, options?: RequestOptions) {
    return this.request<T>(url, {
      method: "DELETE",
      params,
      ...options,
    })
  }

  useInterceptorRequest(handler: InterceptorRequestHandler) {
    this.interceptorRequestHandlers.push(handler)
  }

  useInterceptorResponse(handler: InterceptorResponseHandler) {
    this.interceptorResponseHandlers.push(handler)
  }

  useInterceptorError(handler: InterceptorResponseErrorHandler) {
    this.interceptorResponseErrorHandlers.push(handler)
  }

  protected processInterceptorRequest(options: RequestOptions) {
    let newOptions = { ...options }
    for (const handler of this.interceptorRequestHandlers) {
      newOptions = handler(newOptions)
    }

    return newOptions
  }

  protected processInterceptorResponse<T>(response: T, originResponse: Response, config: RequestOptions) {
    let newResponse = cloneDeep(response)
    for (const handler of this.interceptorResponseHandlers) {
      newResponse = handler(newResponse)
    }

    const headers = Object.fromEntries(originResponse.headers.entries())

    return {
      data: newResponse,
      headers,
      url: originResponse.url,
      status: originResponse.status,
      statusText: originResponse.statusText,
      config,
    } as ResponseTemplate<T>
  }

  protected catchException(error: any) {
    let newError = cloneDeep(error)
    for (const handler of this.interceptorResponseErrorHandlers) {
      newError = handler(newError)
    }

    return newError
  }
}
