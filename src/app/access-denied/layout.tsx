import { Metadata } from "next"
import { appConfig } from "@config/app"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Không có quyền truy cập",
  description: "Không có quyền truy cập",
  keywords: "",
  metadataBase: new URL(appConfig.appUrl),
  openGraph: {
    title: "Không có quyền truy cập",
    description: "Không có quyền truy cập",
    url: "",
    images: [],
  },
  twitter: {
    title: "Không có quyền truy cập",
    description: "Không có quyền truy cập",
    images: [],
  },
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutAccessDenied({ children }: Props) {
  return <div className={"login-access-denied h-full"}>{children}</div>
}
