import { UtxnkContainer } from "./container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function UtxnkPage() {
  await checkLogin()

  return <UtxnkContainer />
}
