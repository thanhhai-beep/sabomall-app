import { IM1OrderInfo } from "@/type/Order"

export const feeNameMapping: { [key: string]: any } = {
  emd_fee: "Phí thanh toán một phần",
  special_packaging: "Phí đóng gỗ riêng",
  standard_packaging: "Phí đóng gỗ chung",
  purchasing: "Phí dịch vụ đảm bảo hàng hoá",
  additional_other: "Phụ thu khác",
  normal_shipping: "Phí vận chuyển quốc tế",
  inspection_advance: "Kiểm hàng",
  inspection: "Phí đảm bảo số lượng",
  special_bubble_wrapping: "Phí quấn bọt khí riêng",
  standard_bubble_wrapping: "Phí quấn bọt khí chung",
  domestic_shipping: "Vận chuyển quốc tế",
  standard_shipping: "Phí vận chuyển quốc tế",
}

export const useGetFees = (m1OrderInfoString?: string) => {
  let totalFees = 0
  let newFees: {
    type: string
    service: string | null
    provisionalAmount: number
  }[] = []
  const m1OrderInfo = m1OrderInfoString ? (JSON.parse(m1OrderInfoString) as IM1OrderInfo) : undefined
  if (m1OrderInfo) {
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
      if (fee.provisionalAmount) {
        totalFees = fee.provisionalAmount + totalFees
      }
    }
  }
  return { totalFees, fees: newFees }
}
