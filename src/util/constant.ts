import { removeVietnameseAccents } from "@util/Common"

export const PHONE_ERROR_LIST = [
  "0987654321",
  "123456789",
  "0999999999",
  "0988888888",
  "0977777777",
  "0966666666",
  "0333333333",
  "0111111111",
  "0222222222",
  "0000000000",
  "0444444444",
  "0555555555",
  "0666666666",
  "0777777777",
  "0888888888",
  "0986868686",
  "0968686868",
]

export const INFO_MARKETPLACE: { [key: string]: any } = {
  "1688": { icon: "/cart/icon_1688.png", text: "1688", linkProduct: (title?: string, id?: string) => `/products/${encodeURIComponent(removeVietnameseAccents(title))}-u.${id}` },
  taobao: { icon: "/cart/icon_taobao.png", text: "Taobao", linkProduct: (title?: string, id?: string) => `https://detail.tmall.com/item.htm?id=${id}&itemIds=${id}` },
  tmall: { icon: "/cart/icon_tmall.png", text: "Tmall", linkProduct: (title?: string, id?: string) => `https://item.taobao.com/item.htm?id=${id}&itemIds=${id}` },
}

export const ORDER_STATUS: any = {
  NEW: "Chờ thanh toán",
  DEPOSITED: "Đã đặt cọc",
  ACCEPTED: "Chưa mua",
  PURCHASING: "Đang mua",
  PURCHASED: "Đã mua",
  DELIVERING: "Đang giao",
  DELIVERED: "Đã giao",
  CANCELLED: "Đã hủy",
  MERCHANT_DELIVERING: "Người bán giao",
  PUTAWAY: "Hàng về kho",
  TRANSPORTING: "Đang giao hàng",
  READY_FOR_DELIVERY: "Chờ giao",
  OUT_OF_STOCK: "Hết hàng",
  MIA: "Thất lạc",
  DELIVERY_CANCELLED: "Khách không nhận",
  PAID: "Đã thanh toán",
  INITIALIZE: "Chờ xử lý",
  PROCESSING: "Đang xử lý",
  CANCELED: "Đã huỷ",
}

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

export const SELLER_CODE = {
  SUPER_FACTORY: "super_factory",
  POWERFUL_MERCHANTS: "powerful_merchants",
  TP_MEMBER: "tp_member",
}

export const serviceKey = [
  "certifiedFactory",
  // "dfSalePrice", "dfLowPrice",
  "shipIn48Hours",
  "shipIn24Hours",
]

export const serviceLabel: { [key in string]: string } = {
  certifiedFactory: "Được chọn lọc bởi 1688",
  // dfSalePrice: "Phân phối giá độc quyền",
  // dfLowPrice: "Cùng phong cách và giá rẻ",
  shipIn48Hours: "VCNĐ Trung Quốc trong 48h",
  shipIn24Hours: "VCNĐ Trung Quốc trong 24h",
}
