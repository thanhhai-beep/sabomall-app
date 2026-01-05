import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Chi tiết phiếu giao - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutOrderDeliveryNoteDetail({ children }: Props) {
  return <div className={"orders-delivery-note-detail-layout"}>{children}</div>
}
