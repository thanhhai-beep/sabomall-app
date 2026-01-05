import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Danh sách đơn hàng - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutOrders({ children }: Props) {
  return <div className={"orders-layout"}>{children}</div>
}
