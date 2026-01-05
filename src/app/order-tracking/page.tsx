import React from "react"
import { ContainerOrderTracking } from "@app/order-tracking/container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function OrderTrackingPage() {
  await checkLogin()

  return <ContainerOrderTracking />
}
