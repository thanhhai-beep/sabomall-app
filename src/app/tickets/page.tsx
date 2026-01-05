import { ListTicketsSection } from "./container"
import React from "react"
import { checkLogin } from "@/middleware/checkLogin"

export default async function OrderTicketsPage() {
  await checkLogin()
  return <ListTicketsSection />
}
