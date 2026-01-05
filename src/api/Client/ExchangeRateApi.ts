import { ExchangeRate } from "@type/ExchangeRate"
import { apiM1Client } from "@util/Api/Client"

const getCurrentExchangeRate = async () => {
  try {
    return await apiM1Client.get<ExchangeRate[]>(`exchange_rates/current`)
  } catch (error) {
    return null
  }
}

export const ExchangeRateApi = {
  getCurrentExchangeRate,
}
