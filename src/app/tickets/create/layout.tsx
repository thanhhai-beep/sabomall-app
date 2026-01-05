import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Tạo khiếu nại - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutCreateTicket({ children }: Props) {
  return <div className={"create-ticket-layout"}>{children}</div>
}
