import React, { FC } from "react"
import { CartContainer } from "@app/cart/container/CartContainer"
import { checkLogin } from "@/middleware/checkLogin"

type Props = {}
const CartScreen: FC<Props> = async () => {
  await checkLogin()

  return <CartContainer />
}

export default CartScreen
