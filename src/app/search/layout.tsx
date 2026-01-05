import { Metadata } from "next"
import { CookiesProvider } from "next-client-cookies/server"
import React from "react"
import { appConfig } from "@config/app"

type Props = {
  children?: React.ReactNode
}

// Don't remove
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Tìm kiếm sản phẩm trên SaboMall",
    description: "Tìm kiếm sản phẩm trên SaboMall",
    keywords: "",
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
      title: "Tìm kiếm sản phẩm trên SaboMall",
      description: "Tìm kiếm sản phẩm trên SaboMall",
      url: new URL(appConfig.appUrl),
      images: [],
    },
    twitter: {
      title: "Tìm kiếm sản phẩm trên SaboMall",
      description: "Tìm kiếm sản phẩm trên SaboMall",
      images: [],
    },
  }
}

export default function LayoutScreenHome({ children }: Props) {
  return <CookiesProvider>{children}</CookiesProvider>
}
