import { Metadata } from "next"
import React from "react"
import { appConfig } from "@config/app"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Xác nhận thanh toán",
  description: "",
  keywords: "",
  metadataBase: new URL(appConfig.appUrl),
  openGraph: {
    title: "Xác nhận thanh toán",
    description: "Xác nhận thanh toán",
    url: new URL(appConfig.appUrl),
    images: [],
  },
  twitter: {
    title: "Xác nhận thanh toán",
    description: "",
    images: [],
  },
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutScreenOrderPayment({ children }: Props) {
  return <div className={"order-payment-layout"}>{children}</div>
}
