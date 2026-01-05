"use client"

import { useAuthStore } from "@/stores/authStore"
// import { localStore } from "@/util/LocalStore"
// import Cookies from "js-cookie"
import { usePathname } from "next/navigation"
import React from "react"

interface Props {
  status: number | null
}

export const LayoutAuth = (props: Props) => {
  const { status } = props
  const skipLogin = useAuthStore(state => state.skipLogin)
  const pathname = usePathname()
  const pathnameNotCheck = ["/authentication", "/sapo", "/login", "/open-id", "/logout", "/signup", "/register"]
  if (!pathnameNotCheck.includes(pathname) && (status === 401 || !status) && !skipLogin) {
    console.log("/login")
    // Cookies.remove("accessToken")
    // localStore.removeItem("accessToken")
    // Cookies.remove("m1_session")
    // localStore.removeItem("m1_session")
    // Cookies.remove("loggedUser")
    // localStore.removeItem("loggedUser")
    // window.location.href = "/login"
  }

  return <></>
}
