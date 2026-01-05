import { reduce } from "lodash"
import { IM1OrderInfo, OrderView } from "@/type/Order"

export const useFinancialOrders = (orders: OrderView[]) => {
  let totalValue = 0
  let totalOrigin = 0
  let total = 0
  let totalFees = 0
  let totalOrderItem = 0
  let totalQuantity = 0
  let totalPayment = 0
  let saleMemberShip = 0
  let totalMerchantShippingCost = 0
  for (let index = 0; index < orders.length; index++) {
    const order = orders[index]
    const originTotal = reduce(order?.orderItems, (sum, item) => sum + (item?.priceOrigin > item?.wholeSalePrice ? item?.priceOrigin : item?.wholeSalePrice) * item?.quantity, 0)
    const total = reduce(order?.orderItems, (sum, item) => sum + item?.totalValue, 0)
    const memberDiscountPrice = Number(total?.toFixed(2)) - Number(originTotal?.toFixed(2))
    saleMemberShip = Math.abs(saleMemberShip) + Math.abs(memberDiscountPrice)
    totalValue = totalValue + total
    totalOrigin = totalOrigin + originTotal

    totalOrderItem = totalOrderItem + order.orderItems.length
    totalQuantity = totalQuantity + order.totalQuantity
    totalMerchantShippingCost = totalMerchantShippingCost + order.merchantShippingCostOrigin
    let newFees: {
      type: string
      service: string | null
      provisionalAmount: number
    }[] = []
    const m1OrderInfo = order.m1OrderInfo ? (JSON.parse(order.m1OrderInfo) as IM1OrderInfo) : undefined
    totalPayment += (order.depositOnDemand / 100) * (order.totalValue + order.merchantShippingCostOrigin)

    if (m1OrderInfo) {
      let totalFeesOrder = 0
      const normalShipping = m1OrderInfo?.fees?.find((fee: any) => fee?.type === "normal_shipping")?.provisionalAmount ?? 0
      const additionalOther = m1OrderInfo?.fees?.find((fee: any) => fee?.type === "additional_other")?.provisionalAmount ?? 0
      newFees = m1OrderInfo.fees.filter((e) => e.type !== "additional_other" && (!e.service || m1OrderInfo.services.map((e) => e.code).includes(e.service ?? "")))
      newFees = newFees.map((e) => ({
        type: e.type,
        service: e.service,
        provisionalAmount: (e?.service || e?.type) === "standard_shipping" ? ((normalShipping + additionalOther) * 10) / 9 : e.provisionalAmount,
      }))
      for (let index = 0; index < newFees.length; index++) {
        const fee = newFees[index]
        totalFeesOrder += fee.provisionalAmount
      }
      totalFees += totalFeesOrder
    }
  }

  total = totalFees + totalMerchantShippingCost + totalValue
  return {
    totalQuantity,
    totalOrderItem,
    total,
    totalValue,
    totalFees,
    totalMerchantShippingCost,
    totalPayment,
    saleMemberShip,
    totalOrigin,
  }
}
