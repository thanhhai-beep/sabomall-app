import { Metadata } from "next"
import { appConfig } from "@config/app"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Tìm nguồn hàng sỉ - Lên SaboMall",
  description: "Tìm nguồn hàng sỉ - Lên SaboMall",
  keywords: "",
  metadataBase: new URL(appConfig.appUrl),
  openGraph: {
    title: "Tìm nguồn hàng sỉ - Lên SaboMall",
    description: "Tìm nguồn hàng sỉ - Lên SaboMall",
    url: "",
    images: {
      url: "/img_thumbnail.png",
      width: "100%",
      height: "100%",
    },
  },
  twitter: {
    title: "Tìm nguồn hàng sỉ - Lên SaboMall",
    description: "Tìm nguồn hàng sỉ - Lên SaboMall",
    images: {
      url: "/img_thumbnail.png",
      width: "100%",
      height: "100%",
    },
  },
  alternates: {
    canonical: "https://m.sabomall.com",
  },
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutScreenHome({ children }: Props) {
  return <div className={"home-layout"}>{children}</div>
}
