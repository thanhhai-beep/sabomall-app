import { Metadata } from "next"

// https://nextjs.org/docs/app/building-your-application/optimizing/metadata
export const metadata: Metadata = {
  title: "Yêu cầu báo giá - SaboMall",
}

type Props = {
  children?: React.ReactNode
}

export default function LayoutUtxnk({ children }: Props) {
  return <div className="utxnk-sabo">{children}</div>
}
