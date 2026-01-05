import { StyledOrderList } from "./container"
import React from "react"
import { checkLogin, isLogged } from "@/middleware/checkLogin"

export default async function OrderListPage() {
  await checkLogin()
  const { logged } = await isLogged()

  return <StyledOrderList logged={logged} />
}
