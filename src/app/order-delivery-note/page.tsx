import { OrderDeliveryNote } from "./container"
import React from "react"
import { checkLogin } from "@/middleware/checkLogin"

export default async function OrderDeliveryNotePage() {
  await checkLogin()
  return <OrderDeliveryNote />
}
