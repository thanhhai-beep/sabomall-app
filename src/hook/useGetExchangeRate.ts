import BigNumber from "bignumber.js"
import { find, get } from "lodash"
import { useQuery } from "@tanstack/react-query"
import { formatCurrency } from "@util/ExchangeRates"
import { ExchangeRate } from "@/type/ExchangeRate"
import { IFeePolice } from "@/type/Payment"
import { apiM1Client } from "@/util/Api/Client"
import { localStore } from "@/util/LocalStore"

// type Arg = {
//   [keyword: string]: Record<any, any>
// }

export const useGetExchangeRate = () => {
  const loggedUser = localStore.getJson("loginSession")
  const { data } = useQuery({
    queryKey: ["exchange_rates_current"],
    queryFn: () => apiM1Client.get<ExchangeRate[]>(`exchange_rates/current`),
    refetchOnWindowFocus: false,
    refetchInterval: false,
    refetchIntervalInBackground: false,
    refetchOnMount: false,
    retry: 1,
    enabled: !loggedUser,
  })

  const rateData = get(find(data?.data, { code: "CNH/VND" }), "rate")

  const convertPriceByExchangeRatesNumber = (price: number | string) => {
    const exchangeRates = localStore.getJson("exchangeRates") || {}
    const loggedUser = localStore.getJson("loginSession")

    price = Number(price).toFixed(14)
    let { rate } = exchangeRates
    if (!rate && !loggedUser) {
      // rate = process.env.NEXT_EXCHANGE_RATE || 3340
      // rate = _.get(publicExchangeRate, 'rate') || rateData
      rate = rateData
    }
    return new BigNumber(price || 0).times(new BigNumber(rate || 0)).toNumber()
  }

  const getShipFeePriceByExchangeRates = (price: number | string) => {
    const exchangeRates = localStore.getJson("exchangeRates") || {}
    const loggedUser = localStore.getJson("loginSession")

    price = Number(price).toFixed(14)
    let { rate } = exchangeRates
    if (!rate && !loggedUser) {
      // rate = process.env.NEXT_EXCHANGE_RATE || 3340
      // rate = _.get(publicExchangeRate, 'rate') || rateData
      rate = rateData
    }

    const priceNew = new BigNumber(price || 0).times(new BigNumber(rate)).toNumber()
    const feePolices: IFeePolice[] | null = localStore.getJson("feePolices")

    if (feePolices) {
      const feePolice = feePolices.find((e) => priceNew >= e.min && e.max >= priceNew)

      if (feePolice) {
        if (feePolice.useRate) {
          return priceNew * (feePolice.rate ?? 0)
        } else {
          return feePolice.defaultFee
        }
      }
    }
    if (priceNew < 1000000) {
      return 20000
    } else {
      return priceNew * (3 / 100)
    }
  }

  const convertVndToCny = (price: number | string) => {
    if (!price) return 0
    const exchangeRates = localStore.getJson("exchangeRates") || {}
    const loggedUser = localStore.getJson("loginSession")

    let { rate } = exchangeRates
    if (!rate && !loggedUser) {
      // rate = process.env.NEXT_EXCHANGE_RATE || 3340
      // rate = _.get(publicExchangeRate, 'rate') || rateData
      rate = rateData
    }
    // const priceNew = new BigNumber(price).dividedBy(new BigNumber(rate)).toNumber();
    const priceNew = parseFloat((Number(price) / Number(rate))?.toString())?.toFixed(2)
    return priceNew
  }

  const convertPriceByExchangeRates = (price: number | string, floor?: boolean) => {
    return formatCurrency(floor ? Math.floor(convertPriceByExchangeRatesNumber(price)) : convertPriceByExchangeRatesNumber(price).toFixed(2))
  }
  return {
    ...data,
    convertPriceByExchangeRates,
    convertVndToCny,
    getShipFeePriceByExchangeRates,
  }
}
