"use client"

import { ConfigProvider } from "antd"
import dynamic from "next/dynamic"
import { RecoilRoot } from "recoil"
import { themeConfig } from "@config/theme"
import { MessageProvider } from "@provider/MessageProvider"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import cookie from "js-cookie"
import Script from "next/script"
import { usePathname } from "next/navigation"
import { appConfig } from "@/config/app"
import { useEffect } from "react"
import socket from "@/util/SocketIO"
import { clearCookie } from "@/util/Cookie"
import { clearStorage, localStore } from "@/util/LocalStore"
import { SapoStoreApi } from "@/api/Client/SapoStoreApi"

const FeatBitProvider = dynamic(() => import("./FeatBitProvider").then((mod) => mod.FeatBitProvider), { ssr: false })
const queryClient = new QueryClient()

type Props = {
  logged: boolean
  children: React.ReactNode
}

export const AppProvider: React.FC<Props> = ({ logged, children }) => {
  const pathname = usePathname();
  const pathEmbeded = ["/authentication", "/sapo", "/open-id", "/logout", "/confirm-logout"]
  if (typeof document !== "undefined" && appConfig.appUrl.indexOf('localhost') < 0) {
    const sapoApp = (window as any).SapoApp
    if (sapoApp && !sapoApp._isReady && !pathEmbeded.includes(pathname)) {
      if (typeof sapoApp !== "undefined") {
        const sbmApiKey = cookie.get('sbmApiKey');
        const sbmStore = cookie.get('sbmStore')
        sapoApp.init({
          apiKey: `${sbmApiKey}`,
          shopOrigin: `https://${sbmStore}`,
        })
        const initSapo = () => {
          sapoApp.ready(() => { })
          sapoApp.Bar.setTitle("Sapo")
        }
        initSapo()
      }
    } else if (sapoApp) {
      sapoApp.Bar.setTitle("Sapo")
    }
  }

  const receiveMsg = async (buffer: Uint8Array) => {
    try {
      const sbmVerify = cookie.get("sbmVerify")
      if (buffer) {
        const decoder = new TextDecoder('utf-8');
        const message = decoder.decode(buffer);
        const data = JSON.parse(message)
        if (!pathEmbeded.includes(pathname) && data && data?.isSuccess && data?.sbmVerify == sbmVerify) {
          //Logout
          if (data?.type == 'logout') {
            clearCookie();
            clearStorage();
            window.location.href = '/'
          }
          //Login
          if (data?.type == 'login') {
            localStore.setJson("loginSession", {
              accessToken: data?.accessToken,
            })
            localStore.setItem("accessToken", data?.accessToken)
            cookie.set("accessToken", data?.accessToken, { sameSite: "None", secure: true, partitioned: true, expires: 30 })
            localStore.setJson("loggedUser", data?.loggedUser)
            cookie.set("loggedUser", JSON.stringify(data?.loggedUser), { sameSite: "None", secure: true, partitioned: true, expires: 30 })
            await SapoStoreApi.updateUser(data?.loggedUser);
            window.location.href = '/'
          }
        }
        //socket?.disconnect();
      }
    } catch (error) {
      console.log(`Error::`, error)
    }
  }

  useEffect(() => {
    // if (!socket?.connected) {
    //   socket?.connect();
    // }
    socket?.on('receiveMsg', receiveMsg);
    return () => {
      socket?.disconnect();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Script
        key="appjs"
        strategy="beforeInteractive"
        src="/libs/sapo.js"></Script>
      <RecoilRoot>
        <ConfigProvider theme={themeConfig}>
          <MessageProvider>
            <FeatBitProvider>
              {children}
              {logged && <></>}
            </FeatBitProvider>
          </MessageProvider>
        </ConfigProvider>
      </RecoilRoot>
    </QueryClientProvider>
  )
}