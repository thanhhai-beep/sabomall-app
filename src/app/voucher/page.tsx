import { VoucherPageContainer } from "@app/voucher/container"
import { checkLogin } from "@/middleware/checkLogin"

export default async function VoucherPage() {
  await checkLogin()
  return <VoucherPageContainer />
}
