"use client"

import { onSignIn } from "@/util/OpenId"
import { Spin } from "antd"
import cookie from "js-cookie"
import { useEffect } from "react"
import querystring from "query-string"

export default function OpenIdPage() {
    useEffect(() => {
        let locationHash = window.location.hash.replace(/#/g, "?") || ""
        if (!locationHash) {
            locationHash = window.location.search
        }
        const params: any = querystring.parse(locationHash)
        cookie.set("sbmVerify", `${params['code']}`, { sameSite: "None", secure: true, partitioned: true, expires: 30 })
        onSignIn()
    }, [])

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            <Spin spinning />
        </div>
    )
}
