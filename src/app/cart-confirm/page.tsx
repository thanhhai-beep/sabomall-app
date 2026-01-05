import { CartConfirmContainer } from "@app/cart-confirm/container"
import { checkLogin, isLogged } from "@/middleware/checkLogin"

export default async function CartConfirmPage() {
  await checkLogin()
  const userLogged = await isLogged()

  return <CartConfirmContainer userLogged={userLogged.profile} />
}
