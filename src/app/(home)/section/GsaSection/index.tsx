import BoxGsa from "./BoxGsa"
import React, { useMemo } from "react"
import { TProductGsaRankType } from "@/type/Home"

type TGsaSectionProps = {}

const GsaSection: React.FC<TGsaSectionProps> = () => {
  const list: {
    key: TProductGsaRankType
    title: string
    tooltip: string
  }[] = useMemo(
    () => [
      {
        key: "anchorHot",
        title: "Sản phẩm hot 1688",
        tooltip: "Dựa trên dữ liệu bán sản phẩm phổ biến gần đây trên nền tảng mua sắm trực tuyến Trung Quốc",
      },
      {
        key: "anchorNew",
        title: "Sản phẩm mới nổi 1688 ",
        tooltip: "Dựa trên dữ liệu mua hàng gần đây trên nền tảng mua sắm trực tuyến Trung Quốc",
      },
      {
        key: "anchorRecommend",
        title: "Sản phẩm gợi ý 1688",
        tooltip: "Dựa trên dữ liệu bán hàng của người dùng có ảnh hưởng trên nền tảng mua sắm trực tuyến Trung Quốc",
      },
      {
        key: "VNHot",
        title: "Sản phẩm bán chạy tại Việt Nam",
        tooltip: "Dựa trên số lượng bán sản phẩm trên 1688 tại thị trường Việt Nam",
      },
      {
        key: "VNTrend",
        title: "Sản phẩm xu hướng tại Việt Nam",
        tooltip: "Dựa trên số lượng sản phẩm có lượt bán tăng vọt trong khoảng thời gian ngắn trên 1688 tại thị trường Việt Nam",
      },
    ],
    []
  )
  return list.map((i) => <BoxGsa key={i.key} title={i.title} type={i.key} tooltip={i.tooltip} />)
}

export default GsaSection
