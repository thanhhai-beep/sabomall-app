import cookie from "js-cookie"
import querystring from "query-string"
import { useEffect, useState } from "react"
import { localStore } from "@/util/LocalStore"
import { generateCodeVerifier } from "@/util/OpenId"

export const useSapo = () => {
  const [isNotPermission, setIsNotPermission] = useState(false)
  const [msg, setMsg] = useState("Đang kiểm tra xác thực, vui lòng đợi")

  useEffect(() => {
    localStore.removeItem("sbmToken")
    localStore.removeItem("sbmApiKey")
    localStore.removeItem("sbmStore")
    let locationHash = window.location.hash.replace(/#/g, "?") || ""
    if (!locationHash) {
      locationHash = window.location.search
    }
    const params: any = querystring.parse(locationHash)
    document.title = "Xác thực"
    if (params["token"]) {
      setMsg("Đang tiến hành đăng nhập vui lòng chờ trong giây lát")
    } else {
      setIsNotPermission(true)
      setMsg("Không thể đăng nhập")
    }
    const codeVerify = `${generateCodeVerifier(43)}`;
    localStore.setItem("sbmToken", params["token"])
    localStore.setItem("sbmApiKey", params["key"])
    localStore.setItem("sbmStore", params["store"])
    localStore.setItem("sbmVerify", codeVerify)
    cookie.set("sbmToken", params["token"], { sameSite: "None", secure: true, partitioned: true, expires: 30 })
    cookie.set("sbmApiKey", params["key"], { sameSite: "None", secure: true, partitioned: true, expires: 30 })
    cookie.set("sbmStore", params["store"], { sameSite: "None", secure: true, partitioned: true, expires: 30 })
    cookie.set("sbmVerify", codeVerify, { sameSite: "None", secure: true, partitioned: true, expires: 30 })
    setTimeout(() => {
      window.location.href = "/"
    }, 2000)
  }, [])

  return {
    isNotPermission,
    msg,
  }
}
