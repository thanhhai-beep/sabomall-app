import { Metadata } from "next"
import { appConfig } from "@config/app"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Danh mục | Sabomall",
  description: "Danh mục tại sabomall.com",
  keywords: "",
  metadataBase: new URL(appConfig.appUrl),
  openGraph: {
    title: "Danh mục | Sabomall",
    description: "Danh mục tại sabomall.com",
    url: "",
    images: [],
  },
  twitter: {
    title: "Danh mục | Sabomall",
    description: "Danh mục tại sabomall.com",
    images: [],
  }
}

type Props = {
  children?: React.ReactNode
}

export default function CategoryLayout({ children }: Props) {
  return <div className={"category-layout h-full"}>{children}</div>
}
