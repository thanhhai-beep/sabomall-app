import { Metadata } from "next"
import { CookiesProvider } from "next-client-cookies/server"
import React from "react"
import { appConfig } from "@config/app"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Xác nhận đơn hàng",
  description: "",
  keywords: "",
  metadataBase: new URL(appConfig.appUrl),
  openGraph: {
    title: "",
    description: "",
    url: "",
    images: [],
  },
  twitter: {
    title: "",
    description: "",
    images: [],
  },
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutScreenCartConfirm({ children }: Props) {
  return (
    <CookiesProvider>
      <div className={"profile-layout bg-gray-50"}>{children}</div>
    </CookiesProvider>
  )
}
