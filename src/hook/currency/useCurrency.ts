import { useGetExchangeRateQuery } from "."
import { find } from "lodash"
import { useCallback, useMemo } from "react"
import { useRecoilValue } from "recoil"
import { Currency, currencyList, CurrencyPosition, selectedTargetCurrencyState } from "src/recoil"

export const useCurrency = () => {
  const { data: exchangeRate } = useGetExchangeRateQuery()
  const selectedTargetCurrency = useRecoilValue(selectedTargetCurrencyState)
  const { symbol: symbolTarget, position: positionTarget, decimalDigits: decimalDigitsTarget } = useMemo(() => currencyList[selectedTargetCurrency], [selectedTargetCurrency])

  const { symbol: symbolCNY, position: positionCNY, decimalDigits: decimalDigitsCNY } = useMemo(() => currencyList[Currency.CNY], [])

  /**
   * By: @caohv
   * 1. Lấy ra đơn vị tiền tệ gốc (base) là CNY
   * 2. Lấy ra đơn vị tiền tệ trung gian (Ví dụ: là CNH)
   * 3. Lấy ra tỷ giá của đơn vị tiền tệ gốc (CNY) so với đơn vị tiền tệ trung gian (CNH): rateOriginToMidCurrency
   * 4. Lấy ra tỷ giá của đơn vị đích (VND) so với đơn vị tiền tệ trung gian (CNH): rateVNDToCNH
   * 5. Tỷ giá chuyển đổi từ đơn vị tiền tệ gốc (CNY) sang đơn vị đích (VND): 1 CNY = (rateOriginToMidCurrency / rateVNDToCNH) VND
   * 6. Công thức chuyển đổi: amount * (rateOriginToMidCurrency / rateVNDToCNH)
   */

  // Đơn vị tiền tệ trung gian. Hiện tại đang là CNH. Về sau có thể bị thay đổi. Cần lưu ý
  const ORIGIN_CURRENCY = Currency.CNY
  const MID_CURRENCY = Currency.CNH

  // Lấy ra đơn vị tiền tệ gốc (code) là CNY/CNH

  const getOriginCurrency = useMemo(
    () =>
      find(exchangeRate || [], {
        base: ORIGIN_CURRENCY,
        exchange: MID_CURRENCY,
      }),
    [MID_CURRENCY, ORIGIN_CURRENCY, exchangeRate]
  )
  const rateOriginToMidCurrency = useMemo(() => getOriginCurrency?.rate, [getOriginCurrency?.rate])

  const getTargetCurrency = useMemo(() => find(exchangeRate, (e) => e.base === MID_CURRENCY && e.exchange === selectedTargetCurrency), [MID_CURRENCY, exchangeRate, selectedTargetCurrency])
  const rateTargetToMidCurrency = useMemo(() => getTargetCurrency?.rate, [getTargetCurrency?.rate])

  const renderAmount = useCallback((amount: string) => {
    // Replace commas with dots
    const calcAmount = amount?.replace(/,/g, ".")

    // Format the number with commas for thousands separators
    const [integerPart, decimalPart] = calcAmount.split(".")
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".")

    // Concatenate integer part and decimal part (if any)
    let formattedAmount = formattedIntegerPart
    if (decimalPart) {
      formattedAmount += "," + decimalPart
    }

    return formattedAmount
  }, [])

  const logicFormatCurrency = useCallback(
    (amount: string, hasSymbol = true, position: CurrencyPosition, symbol: string) => {
      const calcAmount = amount?.replace(/\./g, ",")
      let formattedAmount = renderAmount(calcAmount)
      if (hasSymbol) {
        switch (position) {
          case CurrencyPosition.Left:
            formattedAmount = `${symbol}${formattedAmount}`
            break
          case CurrencyPosition.Right:
            formattedAmount = `${formattedAmount}${symbol}`
            break
          default:
            formattedAmount = `${formattedAmount}${symbol}`
            break
        }
        if (Number(amount) < 0) {
          // Nếu là số âm thì thêm dấu trừ vào đầu
          // Nếu ký hiệu tiền tệ nằm bên trái thì giữ dấu trừ và số tiền sẽ có dấu cách
          formattedAmount = `${position === CurrencyPosition.Left ? "-" : "-"}${formattedAmount.replace("-", "")}`
        }
      }
      return {
        // Giá trị type number dùng để tính toán
        amount: Number(amount),
        // Giá trị type string dùng để hiển thị
        formattedAmount,
      }
    },
    [renderAmount]
  )

  // Hàm chuyển đổi từ CNY sang 1 đơn vị tiền tệ khác (Ví dụ: VND)
  const convertOriginToTargetCurrency = useCallback(
    (amount: number | string, hasSymbol = true) => {
      if (!rateOriginToMidCurrency || !rateTargetToMidCurrency) return null
      let newAmount = amount
      if (!newAmount) newAmount = 0
      newAmount = Number(newAmount)
      const calcAmount = (Number(newAmount) * (rateOriginToMidCurrency * rateTargetToMidCurrency))?.toFixed(decimalDigitsTarget)
      return logicFormatCurrency(calcAmount, hasSymbol, positionTarget, symbolTarget)
    },
    [rateOriginToMidCurrency, rateTargetToMidCurrency, decimalDigitsTarget, logicFormatCurrency, positionTarget, symbolTarget]
  )

  // Hàm chuyển đổi từ đơn vị tiền tệ đích (Ví dụ: VND) sang CNY
  const convertTargetToOriginCurrency = useCallback(
    (amount: number | string, hasSymbol = true) => {
      if (!rateOriginToMidCurrency || !rateTargetToMidCurrency) return null
      let newAmount = amount
      if (!newAmount) newAmount = 0
      newAmount = Number(newAmount)
      const calcAmount = (Number(newAmount) * (rateOriginToMidCurrency / rateTargetToMidCurrency))?.toFixed(decimalDigitsCNY)
      return logicFormatCurrency(calcAmount, hasSymbol, positionCNY, symbolCNY)
    },
    [rateOriginToMidCurrency, rateTargetToMidCurrency, decimalDigitsCNY, logicFormatCurrency, positionCNY, symbolCNY]
  )

  const formatOriginCurrency = useCallback(
    (
      amount: number | string,
      hasSymbol = true,
      {
        decimalDigits,
      }: {
        decimalDigits?: number
      } = {}
    ) => {
      let newAmount = amount
      if (!newAmount) newAmount = 0
      newAmount = Number(newAmount)
      const calcAmount = Number(newAmount)?.toFixed(decimalDigits || decimalDigitsCNY)
      return logicFormatCurrency(calcAmount, hasSymbol, positionCNY, symbolCNY)
    },
    [decimalDigitsCNY, logicFormatCurrency, positionCNY, symbolCNY]
  )

  const formatTargetCurrency = useCallback(
    (amount: number | string, hasSymbol = true) => {
      let newAmount = amount
      if (!newAmount) newAmount = 0
      newAmount = Number(newAmount)
      const calcAmount = Number(newAmount)?.toFixed(decimalDigitsTarget)
      return logicFormatCurrency(calcAmount, hasSymbol, positionTarget, symbolTarget)
    },
    [decimalDigitsTarget, logicFormatCurrency, positionTarget, symbolTarget]
  )

  const formatCurrency = useCallback(
    (amount: number | string, currency: Currency, hasSymbol = true) => {
      const { symbol, position, decimalDigits } = currencyList[currency] || {}
      let newAmount = amount
      if (!newAmount) newAmount = 0
      newAmount = Number(newAmount)
      const calcAmount = Number(newAmount)?.toFixed(decimalDigits)
      return logicFormatCurrency(calcAmount, hasSymbol, position, symbol)
    },
    [logicFormatCurrency]
  )

  const rateValue = useMemo(() => {
    if (!rateOriginToMidCurrency || !rateTargetToMidCurrency) return 1
    return rateOriginToMidCurrency * rateTargetToMidCurrency
  }, [rateOriginToMidCurrency, rateTargetToMidCurrency])

  return {
    convertOriginToTargetCurrency,
    convertTargetToOriginCurrency,
    formatOriginCurrency,
    formatTargetCurrency,
    formatCurrency,
    rateTargetToMidCurrency,
    rateValue,
  }
}
