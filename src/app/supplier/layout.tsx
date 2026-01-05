import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Supplier - SaboMall",
}

interface ILayoutScreenSupplierProps {
  children?: React.ReactNode
}

export default function LayoutScreenSupplier({ children }: Readonly<ILayoutScreenSupplierProps>) {
  return <div className="supplier-layout">{children}</div>
}
