import { CartPayment } from "@app/cart-payment/container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function CartConfirmPage() {
  await checkLogin()

  return <CartPayment />
}
