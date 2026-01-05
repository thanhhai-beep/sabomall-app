import { Metadata } from "next"
import { appConfig } from "@config/app"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Sabomall | Tài khoản trả trước",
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

export default function LayoutPrepaidAccount({ children }: Props) {
  return <div className={"prepaid-account"}>{children}</div>
}
