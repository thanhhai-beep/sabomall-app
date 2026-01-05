import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Campaign - SaboMall",
}

interface ILayoutScreenSupplierProps {
  children?: React.ReactNode
}

export default function LayoutScreenSupplier({ children }: Readonly<ILayoutScreenSupplierProps>) {
  return <div className="campaign-layout">{children}</div>
}
