"use client"

import { PaymentSaboMall } from "./PaymentSaboMall"
import { WorldFirstPayment } from "./PaymentWorldFirst"
import { useSearchParams } from "next/navigation"
import React from "react"
import { PaymentQRCodeWrapper } from "@app/cart-payment/container/PaymentQRCodeWrapper"

export const CartPayment = () => {
  const searchParams = useSearchParams()

  const paymentMethod = searchParams.get("paymentMethod")
  const orderCodes = searchParams.get("orderCodes")?.split(",") ?? []

  if (paymentMethod === "ck") {
    return <PaymentQRCodeWrapper orderCodes={orderCodes}></PaymentQRCodeWrapper>
  }

  if (paymentMethod === "worldfirst") {
    return <WorldFirstPayment orderCodes={orderCodes}></WorldFirstPayment>
  }
  return <PaymentSaboMall orderCodes={orderCodes} />
}
