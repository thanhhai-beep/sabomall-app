import numeral from "numeral"
import { viCurrencyConfig } from "@util/Currency/locales/vi"
import { currencyList, CurrencyPosition } from "@/recoil"

numeral.register("locale", "vi", viCurrencyConfig)

export const formatCurrency = (value: string | number, fractionDigits?: number, prefix?: string, suffix?: string) => {
  const formatTemp = "0,0[.]000"
  const roundedNumber = fractionDigits !== undefined ? Number(value).toFixed(fractionDigits) : Number(value)
  let formatted = numeral(roundedNumber).format(formatTemp)
  if (prefix) formatted = `${prefix}${formatted}`
  if (suffix) formatted = `${formatted}${suffix}`

  return formatted
}

export const formatter = (currency: "CNY" | "CNH" | "VND") => {
  const config = currencyList[currency]

  if (currency === "VND") {
    numeral.locale("vi")
  }

  return function (value: string | number) {
    const prefix = config.position === CurrencyPosition.Left ? config.symbol : undefined
    const suffix = config.position === CurrencyPosition.Right ? config.symbol : undefined
    return formatCurrency(value, config.decimalDigits, prefix, suffix)
  }
}
