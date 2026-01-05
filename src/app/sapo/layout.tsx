import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Xác thực tài khoản - Sapo",
  description: "",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutScreenSapo({ children }: Props) {
  return <div className={"authentication-layout"}>{children}</div>
}
