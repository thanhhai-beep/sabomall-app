import { Alert } from "antd"
import dayjs from "dayjs"
import Image from "next/image"
import Link from "next/link"
import { FC, useMemo } from "react"
import styled from "styled-components"
import { useCurrency } from "@hook/currency"
import { OrderView } from "@type/Order"

type Props = {
  order?: OrderView
}

export const CashbackSection: FC<Props> = ({ order }) => {
  const { convertTargetToOriginCurrency, formatTargetCurrency } = useCurrency()

  const isStandardShipping = useMemo(() => !order?.shippingLine, [order?.shippingLine])
  /*
   * kiểm tra ngày hiện tại đã vượt quá ngày hết hạn của cashback chưa
   * */
  const isCashbackExpired = useMemo(() => !dayjs().isAfter(dayjs(order?.cashbackExpirationDate)), [order?.cashbackExpirationDate])

  const isShowCashback = useMemo(() => isCashbackExpired && (isStandardShipping || order?.cashback), [isCashbackExpired, order?.cashback, isStandardShipping])

  const content = useMemo(
    () =>
      isStandardShipping
        ? {
            message: "Trợ Giá Vận Chuyển 2,000đ/Kg",
            description: (
              <div className={"mt-[6px]"}>
                Đơn hàng {">="}5kg và chi phí tiền hàng trên cân nặng {">="}83 tệ/kg qua SaboMall được hoàn 2,000đ/kg.{" "}
                <Link href={"https://app.sabomall.com/vipl7?spm=fxg_4437992.offer-search.0.0.2d154da6vksk4J"} className={"text-purple_100 underline"}>
                  Tìm hiểu thêm
                </Link>
              </div>
            ),
          }
        : {
            message: (
              <>
                Hoàn tiền trợ giá{" "}
                <span className={"text-green_900 font-semibold"}>
                  {convertTargetToOriginCurrency(order?.cashbackValue || 0)?.formattedAmount}{" "}
                  <span className={"font-normal"}> ({formatTargetCurrency(order?.cashbackValue || 0)?.formattedAmount})</span>
                </span>
              </>
            ),
            description: (
              <>
                Đơn hàng đủ điều kiện nhận hoàn tiền theo chương trình trợ giá vận chuyển dựa trên cân nặng ước lượng của SaboMall. Tiền hoàn sẽ được cộng vào tài khoản trả trước khi đơn hàng hoàn
                thành.{" "}
                <Link href={"https://app.sabomall.com/vipl7?spm=fxg_4437992.offer-search.0.0.2d154da6vksk4J"} className={"text-purple_100 hover:underline"}>
                  Tìm hiểu thêm
                </Link>
              </>
            ),
          },
    [isStandardShipping, order?.cashbackValue, convertTargetToOriginCurrency, formatTargetCurrency]
  )

  return (
    isShowCashback && (
      <AlertStyled
        type={"success"}
        showIcon
        icon={<Image width={24} height={24} src={"/cart/icon_cashback.png"} alt={"icon-cashback"} />}
        message={<div className={"text-sm capitalize text-gray_900 font-medium "}>{content.message}</div>}
        description={<div className={"text-gray_700 text-xs"}>{content.description}</div>}
        className={"mt-5 bg-[#EDFAF5] border-none rounded-none px-4 py-3  "}
      />
    )
  )
}

const AlertStyled = styled(Alert)`
  font-size: 14px;
  margin-top: 0 !important;
  .ant-alert-message {
    margin-bottom: 4px;
  }
`
