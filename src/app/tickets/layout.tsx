import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Danh sách khiếu nại - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutTickets({ children }: Props) {
  return <div className={"tickets-layout"}>{children}</div>
}
