import { Metadata } from "next"
import { appConfig } from "@config/app"

export const metadata: Metadata = {
    title: "Đăng ký | Sabomall",
    description: "Đăng ký tại sabomall.com",
    keywords: "",
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
        title: "Đăng ký | Sabomall",
        description: "Đăng ký tại sabomall.com",
        url: "",
        images: [],
    },
    twitter: {
        title: "Đăng ký | Sabomall",
        description: "Đăng ký tại sabomall.com",
        images: [],
    },
    alternates: {
        canonical: "",
    },
}

type Props = {
    children?: React.ReactNode
}

export default function LayoutLogin({ children }: Props) {
    return <div className={"login-layout h-full"}>{children}</div>
}
