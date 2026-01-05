"use client"

import { onLogout } from "@/util/OpenId"
import { Spin } from "antd"
import cookie from "js-cookie"
import { useEffect } from "react"
import querystring from "query-string"
import { localStore } from "@/util/LocalStore"

export default function ConfirmLogoutPage() {
    useEffect(() => {
        let locationHash = window.location.hash.replace(/#/g, "?") || ""
        if (!locationHash) {
            locationHash = window.location.search
        }
        const params: any = querystring.parse(locationHash)
        cookie.set("token_hint", `${params['token']}`, { sameSite: "None", secure: true, partitioned: true, expires: 30 })
        cookie.set("sbmVerify", `${params['code']}`, { sameSite: "None", secure: true, partitioned: true, expires: 30 })
        localStore.setJson('loginSession', {
            accessToken: params['token']
        })
        onLogout(params['token'])
    }, [])

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <Spin spinning />
        </div>
    )
}
