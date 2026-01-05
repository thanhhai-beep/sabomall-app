import { OrderDeliveryNoteDetail } from "./container"
import React from "react"
import { checkLogin } from "@/middleware/checkLogin"

export default async function OrderTrackingDetailPage() {
  await checkLogin()

  return <OrderDeliveryNoteDetail />
}
