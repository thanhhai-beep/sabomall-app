import { apiCbPayClientWithAuth } from "@util/Api/Client"

const createWalletPasscode = (code: string) => apiCbPayClientWithAuth.post(`/wallet/passcode`, { passcode: code })

export const WalletApi = {
  createWalletPasscode,
}
