import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Danh sách mã vận đơn - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutOrderTracking({ children }: Props) {
  return <div className={"orders-tracking-layout"}>{children}</div>
}
