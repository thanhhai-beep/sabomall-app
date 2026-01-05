import { Metadata } from "next"
import { appConfig } from "@config/app"

type Props = {
  children?: React.ReactNode
  params: any
}

export async function generateMetadata(): Promise<Metadata> {
  const title = `Sabomall - Chi Tiết Khiếu Nại`
  return {
    title,
    description: "",
    keywords: "",
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
      title,
      description: "",
      url: "",
      images: [],
    },
    twitter: {
      title,
      description: "",
      images: [],
    },
  }
}

export default function LayoutScreenTicketDetail({ children }: Props) {
  return <section className={"claim-detail-page w-screen"}>{children}</section>
}
