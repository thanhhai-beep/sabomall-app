import { Metadata } from "next"
import { BottomTab } from "@/component/BottomTab"
import { isLogged } from "@/middleware/checkLogin"

export const metadata: Metadata = {
  title: "Giỏ hàng - SaboMall",
  description: ""
}

type Props = {
  children?: React.ReactNode
}

export default async function LayoutScreenCart({ children }: Props) {
  const { logged } = await isLogged()
  return (
    <div className="cart-layout h-screen overscroll-y-none">
      {children}
      <BottomTab activeKey="cart" logged={logged} />
    </div>
  )
}
