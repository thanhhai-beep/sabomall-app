import React from "react"
import { CreateAddressContainer } from "@app/address/create/no-ssr/container/CreateAddressContainer"
import { checkLogin } from "@/middleware/checkLogin"

export default async function IndexScreenCreateAddress() {
  await checkLogin()

  return <CreateAddressContainer />
}
