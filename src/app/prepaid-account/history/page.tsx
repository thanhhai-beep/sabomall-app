import { PrepaidAccountContainer } from "./container"
import React from "react"
import { checkLogin } from "@/middleware/checkLogin"

export default async function IndexScreenAddress() {
  await checkLogin()

  return <PrepaidAccountContainer />
}
