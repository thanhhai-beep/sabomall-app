import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Chi tiết mã vận đơn - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutOrderTrackingDetail({ children }: Props) {
  return <div className={"orders-tracking-detail-layout"}>{children}</div>
}
