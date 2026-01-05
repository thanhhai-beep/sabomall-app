import dataCategoryMapping from "./dataCategoryMapping.json"
import { find, get } from "lodash"

export enum CategoryType {
  OTHER = "OTHER",
  FASHION = "FASHION",
  ELECTRIC_DEVICE = "ELECTRIC_DEVICE",
}

type InputEstimateFee = {
  price: number
  categoryType: CategoryType
  exchangeRate: number
  weight: number
}

type InputSecureGoodsFee = Pick<InputEstimateFee, "price" | "exchangeRate">
type InputFixedFee = Pick<InputEstimateFee, "exchangeRate">

export const calculateEstimateFee = (internationalShippingFee: number, secureGoodsFee: number, fixedFee: number) => {
  return internationalShippingFee + secureGoodsFee + fixedFee
}

export const calculateInternationalShippingFee = (input: InputEstimateFee) => {
  let internationalShippingFee = 0

  if (input.price < 1800) {
    internationalShippingFee = 4.59 * input.exchangeRate * input.weight
  } else if (input.price >= 1800 && input.price <= 4500) {
    internationalShippingFee = 4.19 * input.exchangeRate * input.weight
  } else {
    if (input.categoryType === CategoryType.ELECTRIC_DEVICE) {
      internationalShippingFee = 2.39 * input.exchangeRate * input.weight
    } else if (input.categoryType === CategoryType.FASHION) {
      internationalShippingFee = 2.75 * input.exchangeRate * input.weight
    } else if (input.categoryType === CategoryType.OTHER) {
      internationalShippingFee = 2.39 * input.exchangeRate * input.weight
    }
  }

  return internationalShippingFee
}

export const calculateSecureGoodsFee = (input: InputSecureGoodsFee) => {
  return 0.008 * input.price * input.exchangeRate
}

export const calculateFixedFee = (input: InputFixedFee) => {
  return 0.9 * input.exchangeRate
}

export const findCategorySmbById = (categoryId: number | string) => {
  let item = find(dataCategoryMapping, (x: any) => Number(x.categoryId_level_3) === Number(categoryId))
  if (!item) {
    item = find(dataCategoryMapping, (x: any) => Number(x.categoryId_level_2) === Number(categoryId))
  }
  if (!item) {
    item = find(dataCategoryMapping, (x: any) => Number(x.categoryId_level_1) === Number(categoryId))
  }

  if (get(item, "Nhóm ngành hàng SBM") === CategoryType.ELECTRIC_DEVICE) {
    return CategoryType.ELECTRIC_DEVICE
  } else if (get(item, "Nhóm ngành hàng SBM") === CategoryType.FASHION) {
    return CategoryType.FASHION
  }

  return CategoryType.OTHER
}
