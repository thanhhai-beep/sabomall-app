import { atom } from "recoil"

export enum Currency {
  CNY = "CNY",
  CNH = "CNH",
  VND = "VND",
}

export enum CurrencyPosition {
  Left = "left",
  Right = "right",
}

export const currencyList = {
  VND: {
    symbol: "₫",
    position: CurrencyPosition.Right,
    name: "Vietnamese Dong",
    decimalDigits: 0,
    code: "VND",
  },
  CNY: {
    symbol: "¥",
    position: CurrencyPosition.Left,
    name: "Chinese Yuan",
    decimalDigits: 2,
    code: "CNY",
  },
  CNH: {
    symbol: "¥",
    position: CurrencyPosition.Left,
    name: "Chinese Yuan",
    decimalDigits: 2,
    code: "CNH",
  },
}

export const selectedTargetCurrencyState = atom({
  key: "selectedTargetCurrencyState",
  default: Currency.VND,
})
