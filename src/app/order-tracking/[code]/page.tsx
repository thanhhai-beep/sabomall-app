import React from "react"
import { ContainerDetailOrderTracking } from "@app/order-tracking/[code]/container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function OrderTrackingDetailPage() {
  await checkLogin()

  return <ContainerDetailOrderTracking />
}
