import { get } from "lodash"
import { useEffect, useState } from "react"
import { localStore } from "@util/LocalStore"
import cookie from 'js-cookie'

export const useUser = () => {
  // const isLogged = !!localStore.getItem("loggedUser")
  const isLogged = !!cookie.get("loggedUser")
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const loginSession = localStore?.getJson("loginSession")
    const accessToken = get(loginSession, "accessToken")
    if (accessToken) {
      setProfile(localStore?.getJson("loggedUser"))
    }
  }, [])

  return {
    isLogged,
    profile,
  }
}
