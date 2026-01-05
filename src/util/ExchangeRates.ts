import { localStore } from "@util/LocalStore"

/**
 * Thực hiện format số tiền thành định dạng 1.000.000,00
 * @param number number or string
 * @returns
 */
export const formatCurrency = (number: string | number) => {
  if (!number) {
    number = "0"
  } else {
    number = Number(number).toFixed(2)
    number = `${number}`.replace(".00", "").replace(".", ",")
  }
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export const formatCurrencyToRMB = (amount: number | undefined | null) => {
  if (!amount) amount = 0
  const formatter = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })

  return formatter.format(amount)
}

/**convert vnd to cny*/
export const convertVndToCny = (price: number | string) => {
  if (!price) return 0
  const exchangeRates = localStore.getJson("exchangeRates") || {}
  let { rate } = exchangeRates
  if (!rate) {
    rate = process.env.NEXT_EXCHANGE_RATE || 3340
  }
  const priceNew = parseFloat((Number(price) / Number(rate))?.toString())?.toFixed(2)
  return priceNew
}
