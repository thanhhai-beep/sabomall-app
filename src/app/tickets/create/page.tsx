import CreateTicketContainer from "./container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function CreateTicketScreen() {
  await checkLogin()
  return <CreateTicketContainer />
}
