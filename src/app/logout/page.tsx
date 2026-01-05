'use client'

import { Spin } from 'antd'
import { useEffect } from 'react'
import cookie from "js-cookie"
import socket from '@/util/SocketIO'

export default function IndexScreenLogout() {
    useEffect(() => {
        // if (!socket?.connected) {
        //     socket?.connect()
        // }
        const sbmVerify = cookie.get("sbmVerify")
        const encoder = new TextEncoder()
        const buffer = encoder.encode(JSON.stringify({ isSuccess: true, sbmVerify, type: 'logout'}))
        socket?.emit("sendMsg", buffer, (data: any) => {
            console.log(data)
        })
        setTimeout(() => {
            window.close();
        }, 1000)
    }, [])

    return (
        <div className="w-full h-screen flex items-center justify-center">
            <Spin spinning />
        </div>
    )
}