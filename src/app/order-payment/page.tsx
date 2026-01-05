import { ContainerOrderPayment } from "@app/order-payment/container"
import { checkLogin, isLogged } from "@/middleware/checkLogin"

export default async function OrderPaymentPage() {
  await checkLogin()
  const userLogged = await isLogged()

  return <ContainerOrderPayment userLogged={userLogged.profile} />
}
