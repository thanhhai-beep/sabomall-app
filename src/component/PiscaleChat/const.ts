import { TScreenContext } from "./type"

export const SCREEN_CONTEXT_MAPPING: TScreenContext[] = [
  {
    path: "/",
    screenContext: "Trang chủ",
    suggestionText: "Tìm hiểu về SaboMall?",
  },
  {
    path: "/selloffer/offer-search",
    screenContext: "Tìm kiếm từ khoá",
  },
  {
    path: "/selloffer/image-search",
    screenContext: "Tìm kiếm hình ảnh",
  },
  {
    path: "/selloffer/image-search",
    screenContext: "Tìm kiếm hình ảnh",
  },
  {
    path: "/profile-user",
    screenContext: "Thông tin cá nhân",
  },
  {
    path: "/prepaid-account/history",
    screenContext: "Tài khoản trả trước",
  },
  {
    path: "/cart",
    screenContext: "Giỏ hàng",
    suggestionText: "Cần hỗ trợ đặt hàng?",
  },
  {
    path: "/cart-confirm",
    screenContext: "Tạo đơn mua hàng",
    suggestionText: "Không hiểu tài chính đơn?",
  },
  {
    path: "/cart-payment",
    screenContext: "Chọn phương thức thanh toán",
  },
  {
    path: "/payment-result",
    screenContext: "Thanh toán thành công",
  },
  {
    path: "/orders",
    screenContext: "Danh sách đơn hàng",
    flagSearchParams: {
      key: "statuses",
      flagContext: [
        {
          keys: ["new"],
          screenContext: "Đơn chờ thanh toán",
        },
        {
          keys: ["DEPOSITED", "ACCEPTED", "PURCHASING", "PROCESSING", "PENDING"],
          screenContext: "Đơn chờ xử lý",
        },
        {
          keys: ["PURCHASED"],
          screenContext: "Đơn chờ giao hàng",
        },
        {
          keys: ["MERCHANT_DELIVERING", "CPUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING", "DELIVERY_CANCELLED", "MIA"],
          screenContext: "Đơn đang giao hàng",
        },
        {
          keys: ["DELIVERED"],
          screenContext: "Đơn đã nhận hàng",
        },
        {
          keys: ["CANCELLED", "OUT_OF_STOCK"],
          screenContext: "Đơn hoàn tiền",
        },
        {
          keys: ["CANCELED"],
          screenContext: "Đơn huỷ bỏ",
        },
      ],
    },
  },
  {
    path: "/orders/wait-for-payment/:code",
    screenContext: "Chi tiết đơn hàng chờ thanh toán",
  },
  {
    path: "/orders/:code",
    screenContext: "Chi tiết đơn hàng",
    flagSearchParams: {
      key: "tab",
      flagContext: [
        {
          keys: "1",
          screenContext: "Thông tin đặt hàng chi tiết đơn hàng",
        },
        {
          keys: "2",
          screenContext: "Thông tin vận chuyển chi tiết đơn hàng",
        },
        {
          keys: "3",
          screenContext: "Trao đổi trên chi tiết đơn hàng",
        },
        {
          keys: "4",
          screenContext: "Khiếu nại trên chi tiết đơn hàng",
        },
        {
          keys: "5",
          screenContext: "Giao dịch trên chi tiết đơn hàng",
        },
      ],
    },
  },
  {
    path: "/tickets/create",
    screenContext: "Tạo khiếu nại",
  },
  {
    path: "/tickets",
    screenContext: "Danh sách khiếu nại",
  },
  {
    path: "/tickets/:code",
    screenContext: "Chi tiết khiếu nại",
  },
]
