import { apiCbPayClientWithAuth, apiClientWithAuth, apiM1Client } from "@util/Api/Client"
import { OrderView } from "@/type/Order"
import { IErrorPassCode, IPaymentCPResult, IPaymentMethod, IPaymentMethodParams, IPaymentParams, IPaymentResult } from "@/type/Payment"

const getOrders = (orderCodes: string[]) => {
  return apiClientWithAuth.get<OrderView[]>(`orders`, { params: { orderCodes: orderCodes, page: 0, size: 500, type: "CREATE_ORDER", isOnly1688Marketplace: false } })
}

const getQRCode = (params: { type: "CBPAY" | "ALIPAY" }) => {
  return apiCbPayClientWithAuth.get(`/payment/qr-code`, { params })
}

const checkPaymentM26 = (code: string) => {
  return apiClientWithAuth.get(`/orders/${code}`)
}

const checkPaymentM26V2 = (code: string) => {
  return apiClientWithAuth.get(`/orders/new/${code}`)
}

const checkPaymentM1 = (code: string) => {
  return apiM1Client.get(`customer/orders/${code}`)
}

const payment = (params: IPaymentParams) => {
  return apiClientWithAuth.post<IPaymentResult>(`/payment`, params)
}

const checkPassCode = (passcode: string) => {
  return apiCbPayClientWithAuth.post<IErrorPassCode>(`/wallet/check-passcode`, { passcode })
}

const paymentCBPay = (passcode: string, orderCode: string) => {
  return apiCbPayClientWithAuth.post<IPaymentCPResult>(`/payment/cb-pay`, { passcode, orderCode })
}

const getPaymentMethod = (params: IPaymentMethodParams) => {
  return apiClientWithAuth.get<IPaymentMethod[]>(`/payment-methods`, { params })
}

export const PaymentApi = {
  getOrders,
  checkPassCode,
  payment,
  paymentCBPay,
  getQRCode,
  checkPaymentM26,
  checkPaymentM26V2,
  checkPaymentM1,
  getPaymentMethod,
}
