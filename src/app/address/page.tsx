import React from "react"
import { AddressContainer } from "@app/address/container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function IndexScreenAddress() {
  await checkLogin()

  return <AddressContainer />
}
