import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Phiếu giao hàng - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutOrderDeliveryNote({ children }: Props) {
  return <div className={"orders-delivery-note"}>{children}</div>
}
