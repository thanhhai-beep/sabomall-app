import { Metadata } from "next"
import { appConfig } from "@config/app"

export const metadata: Metadata = {
    title: "Đăng nhập | Sabomall",
    description: "Đăng nhập tại sabomall.com",
    keywords: "",
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
        title: "Đăng nhập | Sabomall",
        description: "Đăng nhập tại sabomall.com",
        url: "",
        images: [],
    },
    twitter: {
        title: "Đăng nhập | Sabomall",
        description: "Đăng nhập tại sabomall.com",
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
