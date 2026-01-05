import { DrawChangeFee } from "../ModalSection/DrawChangeFee"
import { Tooltip } from "antd"
import { filter, find, isEmpty, map, reduce, sumBy } from "lodash"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import { DashDivider } from "@component/DesignSystem/Basic/DashDivider"
import { faAngleDown, faAngleUp, faChevronRight, faCircleInfo, faCircleQuestion } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { useGetOrderLieferschiene, useOrderTransportsFee } from "@/hook/useOrder"
import { useOrderLiefecheineFee } from "@/hook/useOrder"
import { IOrderLiefercheineFinance, OrderCoupon } from "@/type/Order"
import { feeNameMapping } from "@/util/constant"

type SumaryBlockProps = {
  fees: any
  orderDetail: any
  status: any
  coupons: OrderCoupon[]
  orderItems: any
}

function M1SumaryBlock(props: SumaryBlockProps) {
  const router = useRouter()
  const { orderDetail, fees, status, coupons, orderItems } = props
  const [openDrawer, setOpenDrawer] = useState<boolean>(false)
  const [isInland, setIsInland] = useState<boolean>(false)
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const { data: deliveryNoteRes } = useGetOrderLieferschiene({ code: orderDetail?.code || "", enabledOn: !!orderDetail?.code })
  const { data: dataTransactionFee } = useOrderTransportsFee(orderDetail?.code || "")

  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)
  const { code } = useParams()
  const orderLiefercheineQuery = useOrderLiefecheineFee(code as string)

  const orderLiefercheineFees = useMemo<IOrderLiefercheineFinance>(() => {
    if (orderLiefercheineQuery && orderLiefercheineQuery.data) {
      return {
        ...orderLiefercheineQuery.data,
        // cod: +orderLiefercheineQuery.data.code.toFixed(2),
      }
    } else return {}
  }, [orderLiefercheineQuery])

  const domesticShippingFee = useMemo<number | undefined>(() => {
    if ((orderLiefercheineFees && orderLiefercheineFees.lastmite) || !isEmpty(find(fees, (iFil) => ["domestic_shipping"]?.includes(iFil?.type?.code)))) {
      return orderLiefercheineFees.lastmite
    }
    return 0
  }, [orderLiefercheineFees, fees])

  const totalExchangedOriginalPrice = useMemo(() => {
    return reduce(orderItems, (sum, item) => sum + (item?.exchangedActualPrice != null ? item?.exchangedActualPrice : item?.exchangedSalePrice) * item?.purchasedQuantity, 0)
  }, [orderItems])

  const feeNormalShipping = useMemo(
    () =>
      sumBy(
        filter(fees, (iFil) => ["additional_other", "normal_shipping", "normal_shipping_6m", "domestic_shipping"]?.includes(iFil?.type?.code)),
        (item) => item?.provisionalAmount
      ),
    [fees]
  )

  const totalFeeM1 = useMemo(
    () =>
      sumBy(
        filter(fees, (iFil) => !["additional_other", "normal_shipping", "normal_shipping_6m", "domestic_shipping"]?.includes(iFil?.type?.code)),
        (item) => item?.provisionalAmount
      ),
    [fees]
  )

  const totalFeeOrder = useMemo(
    () => Number((feeNormalShipping * 10) / 9) + Number(totalFeeM1) - Number(Number((feeNormalShipping * 10) / 9) / 10) + Number(domesticShippingFee) + Number(orderLiefercheineFees?.codFee),
    [feeNormalShipping, totalFeeM1, domesticShippingFee, orderLiefercheineFees]
  )

  const renderPriceServiceRefund = (value: number) => {
    if (value > 0) {
      return (
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray_700">Dịch vụ trả lại:</div>
          <div>
            <span className={"text-xs text-gray_900 font-medium"}>{formatOriginCurrency(value)?.formattedAmount}</span>
            <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(value)?.formattedAmount})</span>
          </div>
        </div>
      )
    }
  }

  const renderTitle = (type: string) => {
    switch (type) {
      case "vctq":
        return (
          <div className="text-xs text-white">
            Phí VCQT được cập nhật chính xác khi hàng về đến kho.{" "}
            <Link target="_blank" href="https://help.sabomall.com/bieu-phi/co-cau-bieu-phi" className="text-blue_800 underline decoration-blue_800 hover:text-blue_500">
              Xem biểu phí
            </Link>
          </div>
        )
      case "vcnd":
        return (
          <div className="text-xs text-white">
            Phí VCNĐ Việt Nam do đơn vị giao hàng chặng cuối tính và thu.{" "}
            <Link target="_blank" href="https://help.sabomall.com/bieu-phi/co-cau-bieu-phi" className="text-blue_800 underline decoration-blue_800 hover:text-blue_500">
              Xem biểu phí
            </Link>
          </div>
        )
      case "purchasing":
        return (
          <div className="text-xs text-white">
            Phí đảm bảo hàng hoá là phí bắt buộc nếu bạn vận chuyển qua đối tác của SaboMall.{" "}
            <Link target="_blank" href="https://help.sabomall.com/bieu-phi/co-cau-bieu-phi" className="text-blue_800 underline decoration-blue_800 hover:text-blue_500">
              Xem biểu phí
            </Link>
          </div>
        )
      case "emd_fee":
        return (
          <div className="text-xs text-white">
            {`Phí thanh toán một phần áp dụng khi bạn chọn tỷ lệ thanh toán trước <100%.`}{" "}
            <Link target="_blank" href="https://help.sabomall.com/bieu-phi/co-cau-bieu-phi" className="text-blue_800 underline decoration-blue_800 hover:text-blue_500">
              Xem biểu phí
            </Link>
          </div>
        )
      default:
        return ""
    }
  }

  const renderTooltip = (type: string) => {
    if (renderTitle(type)) {
      return (
        <Tooltip
          placement="top"
          overlayInnerStyle={{
            color: "#1A1A1A",
            borderRadius: 8,
            padding: "8px",
            width: "100%",
            maxWidth: "220px",
            left: "16px",
          }}
          rootClassName="max-w-2xl"
          color="#1A1A1A"
          title={renderTitle(type)}
          arrow
        >
          <FontAwesomeIcon icon={faCircleQuestion} className="text-[10px] cursor-pointer text-gray_300 ml-1" />
        </Tooltip>
      )
    }
  }

  return (
    <div className=" bg-gray_50">
      {!isCollapsed && (
        <div className=" bg-white pt-6 px-2">
          <div className="grid gap-y-2">
            <div className="flex w-full justify-between items-center">
              <span className="font-medium text-xs text-gray_900">
                1.<span className="ml-1.5">Tiền vốn hàng hoá</span>
              </span>
              <div>
                <span className="text-gray_900 text-sm">{`${formatOriginCurrency(Number(totalExchangedOriginalPrice + orderDetail?.exchangedMerchantShippingCost), true)?.formattedAmount}`}</span>
                <span className={"text-gray_600 text-xs ml-1"}>
                  ({convertOriginToTargetCurrency(Number(totalExchangedOriginalPrice + orderDetail?.exchangedMerchantShippingCost))?.formattedAmount})
                </span>
              </div>
            </div>

            <div className="flex w-full justify-between items-center pl-4">
              <span
                onClick={(e) => {
                  e.stopPropagation()
                  setOpenDrawer(true)
                  setIsInland(true)
                }}
                className="text-gray_700 text-xs flex flex-col"
              >
                <span className="flex items-center gap-1">
                  Phí vận chuyển nội địa TQ {dataTransactionFee?.sumCarriage !== orderDetail?.exchangedMerchantShippingCost && <FontAwesomeIcon className="text-sm text-primary" icon={faCircleInfo} />}
                </span>
                {status === "DEPOSITED" && <span className=" text-gray_300">(tạm tính)</span>}
              </span>
              <span>
                {orderDetail?.exchangedMerchantShippingCost || orderDetail?.exchangedMerchantShippingCost === 0 ? (
                  <>
                    <span className={"text-xs text-gray_700"}>{formatOriginCurrency(orderDetail?.exchangedMerchantShippingCost)?.formattedAmount}</span>
                    <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(orderDetail?.exchangedMerchantShippingCost)?.formattedAmount})</span>
                  </>
                ) : (
                  <span className={"text-xs text-gray_700"}>Đang cập nhật</span>
                )}
              </span>
            </div>

            <div className="flex w-full justify-between items-center pl-4">
              <span className="text-gray_700 text-xs">Tiền hàng</span>
              <div>
                <span className="text-gray_700 text-xs ">{`${formatOriginCurrency(totalExchangedOriginalPrice, true)?.formattedAmount}`}</span>
                <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(totalExchangedOriginalPrice)?.formattedAmount})</span>
              </div>
            </div>
          </div>

          <div className="grid gap-y-2 mt-6">
            <div className="flex w-full justify-between items-center">
              <span className="font-medium text-xs text-gray_900">2 .Tổng phí nhập hàng</span>
              <div>
                <span className="text-sm font-medium text-gray_900">{formatOriginCurrency(totalFeeOrder)?.formattedAmount}</span>
                <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(totalFeeOrder)?.formattedAmount})</span>
              </div>
            </div>

            <div className="grid gap-y-3 pl-4">
              <div className={"flex justify-between items-center"}>
                <span className={"text-xs text-gray_700"}>Phí vận chuyển nội địa VN{renderTooltip("vcnd")}</span>
                {orderLiefercheineFees?.liefercheine && domesticShippingFee !== null ? (
                  <div>
                    <span className={"text-xs text-gray_700"}>{Number(domesticShippingFee) > 0 ? formatOriginCurrency(Number(domesticShippingFee))?.formattedAmount : "Miễn phí"}</span>
                    {Number(domesticShippingFee) > 0 && <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(Number(domesticShippingFee))?.formattedAmount})</span>}
                  </div>
                ) : (
                  <span className="text-xs text-gray_700">Đang cập nhật</span>
                )}
              </div>
              <div className={"flex justify-between items-center"}>
                <span className={"text-xs text-gray_700"}>Phí vận chuyển quốc tế{renderTooltip("vctq")}</span>
                {feeNormalShipping > 0 ? (
                  <div>
                    <span className={"text-xs text-gray_700"}>{formatOriginCurrency((feeNormalShipping * 10) / 9)?.formattedAmount}</span>
                    <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency((feeNormalShipping * 10) / 9)?.formattedAmount})</span>
                  </div>
                ) : (
                  <>
                    {!isEmpty(find(fees, (iFil) => ["domestic_shipping"]?.includes(iFil?.type?.code))) ? (
                      <div>
                        <span className={"text-xs text-gray_700"}>{formatOriginCurrency(0)?.formattedAmount}</span>
                        <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(0)?.formattedAmount})</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray_700">Đang cập nhật</span>
                    )}
                  </>
                )}
              </div>
              {!isEmpty(filter(fees, (iFil) => !["additional_other", "normal_shipping", "normal_shipping_6m", "domestic_shipping"]?.includes(iFil?.type?.code))) &&
                filter(fees, (iFil) => !["additional_other", "normal_shipping", "normal_shipping_6m", "domestic_shipping"]?.includes(iFil?.type?.code))?.map((iFee) => (
                  <div className={"flex justify-between items-center"} key={iFee?.id}>
                    <span className={"text-xs text-gray_700"}>
                      {feeNameMapping[iFee?.type?.code]}
                      {renderTooltip(iFee?.type?.code)}
                    </span>
                    {Number(iFee?.provisionalAmount) !== 0 || iFee?.type?.code == "emd_fee" ? (
                      <div>
                        <span className={"text-xs text-gray_700"}>{`${formatOriginCurrency(Number(iFee?.provisionalAmount || 0), true)?.formattedAmount}`}</span>
                        <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(Number(iFee?.provisionalAmount || 0))?.formattedAmount})</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray_700">Đang cập nhật</span>
                    )}
                  </div>
                ))}
              {orderLiefercheineFees && orderLiefercheineFees.liefercheine && (
                <div className={"flex justify-between items-center"}>
                  <span className={"text-xs text-gray_700"}>Phí thu hộ</span>
                  <div>
                    <span className={"text-xs text-gray_700"}>
                      {orderLiefercheineFees?.codFee && orderLiefercheineFees?.codFee > 0 ? formatOriginCurrency(Number(orderLiefercheineFees?.codFee))?.formattedAmount : "Miễn phí"}
                    </span>
                    {orderLiefercheineFees?.codFee !== null && Number(orderLiefercheineFees?.codFee) > 0 && (
                      <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(Number(orderLiefercheineFees?.codFee))?.formattedAmount})</span>
                    )}
                  </div>
                </div>
              )}
              <div className={"flex justify-between items-center"}>
                <span className={"text-xs text-gray_600"}>
                  Giảm phí hội viên <span className={"text-primary"}>(-10% phí VCQT)</span>
                </span>
                <div>
                  <span className={"text-xs text-gray_700"}>{`${formatOriginCurrency(Number((feeNormalShipping * 10) / 9) / 10, true)?.formattedAmount}`}</span>
                  <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(Number((feeNormalShipping * 10) / 9) / 10)?.formattedAmount})</span>
                </div>
              </div>
            </div>
          </div>

          {coupons && coupons.length > 0 && (
            <div className="flex w-full justify-between mt-6">
              <span className="text-xs font-medium text-gray_900">
                3.<span className="ml-1.5">Mã giảm giá</span>
              </span>
              {orderDetail?.totalCoupon ? (
                <div>
                  <span className={"text-xs text-gray_700"}>{`${formatOriginCurrency(orderDetail?.totalCoupon, true)?.formattedAmount}`}</span>
                  <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(orderDetail?.totalCoupon)?.formattedAmount})</span>
                </div>
              ) : (
                <span className={"text-xs text-gray_700"}>{!isEmpty(coupons) ? map(coupons, "code")?.join(",") : "Đang cập nhật"}</span>
              )}
            </div>
          )}
          <div className="mt-6">
            <DashDivider />
          </div>
        </div>
      )}

      <div className="pt-6 bg-white px-2">
        <div className="flex w-full justify-between">
          <span className="text-sm font-medium text-gray_900">Tổng tiền</span>
          <div>
            <span className={"text-sm font-bold text-primary"}>
              {formatOriginCurrency(Number(orderDetail?.grandTotal + Number(orderLiefercheineFees?.codFee) + Number(orderLiefercheineFees?.lastmite)), true)?.formattedAmount}
            </span>
            <span className={"text-xs text-gray_600 ml-1"}>
              ({convertOriginToTargetCurrency(Number(orderDetail?.grandTotal) + Number(orderLiefercheineFees?.codFee) + Number(orderLiefercheineFees?.lastmite))?.formattedAmount})
            </span>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center px-2 bg-white pb-2">
        <div
          onClick={() => {
            setIsCollapsed((old) => !old)
          }}
        >
          <span className="text-gray_600 text-xs">{isCollapsed ? "Chi tiết" : "Ẩn bớt"}</span>
          <span>
            <FontAwesomeIcon icon={!isCollapsed ? faAngleUp : faAngleDown} className="text-gray_600 text-xs ml-1" />
          </span>
        </div>
      </div>
      <div className="mt-2 bg-white px-2 pt-2 grid gap-y-2">
        <div className="flex justify-between items-center">
          <div className="text-sm font-medium text-gray_900">Thông tin đơn hàng</div>
          {deliveryNoteRes?.data?.length !== 0 && (
            <div className="flex items-center" onClick={() => router.push(`/order-delivery-note?orderCode=${orderDetail?.code}`)}>
              <span className="text-xs text-purple_100 cursor-pointer">Xem phiếu giao hàng</span>
              <FontAwesomeIcon icon={faChevronRight} className="text-xs text-purple_100 ml-1" />
            </div>
          )}
        </div>
        <div className={"flex justify-between items-center"}>
          <span className={"text-xs text-gray_700"}>Đã thanh toán:</span>
          <div>
            <span className={"text-xs font-medium text-green_900"}>
              {formatOriginCurrency(orderDetail?.totalPaid + Number(orderLiefercheineFees?.codFee) + Number(orderLiefercheineFees?.lastmite))?.formattedAmount}
            </span>
            <span className={"text-xs text-gray_600 ml-1"}>
              ({convertOriginToTargetCurrency(orderDetail?.totalPaid + Number(orderLiefercheineFees?.codFee) + Number(orderLiefercheineFees?.lastmite))?.formattedAmount})
            </span>
          </div>
        </div>
        {["OUT_OF_STOCK", "CANCELLED"]?.includes(status) ? renderPriceServiceRefund(orderDetail?.totalPaid) : renderPriceServiceRefund(orderDetail?.totalRefund)}
        {!["OUT_OF_STOCK", "CANCELLED"]?.includes(status) && (
          <div className={"flex justify-between items-center"}>
            <span className={"text-xs text-gray_700"}>{orderDetail?.totalUnpaid >= 0 ? "Cần thanh toán:" : "Tiền thừa:"}</span>
            <div>
              <span className={"text-xs text-yellow_900 font-medium"}>{formatOriginCurrency(Math.abs(orderDetail?.totalUnpaid))?.formattedAmount}</span>
              <span className={"text-gray_600 text-xs ml-1"}>({convertOriginToTargetCurrency(Math.abs(orderDetail?.totalUnpaid))?.formattedAmount})</span>
            </div>
          </div>
        )}
      </div>
      <DrawChangeFee
        openDrawer={openDrawer}
        isInland={isInland}
        setOpenDrawer={setOpenDrawer}
        title="Thay đổi phí vận chuyển"
        content={
          dataTransactionFee?.sumCarriage && dataTransactionFee?.sumCarriage > orderDetail?.exchangedMerchantShippingCost
            ? "Phí vận chuyển nội địa Trung Quốc được giảm"
            : "Phí vận chuyển nội địa Trung Quốc thay đổi do người bán cập nhật"
        }
        oldPrice={dataTransactionFee?.sumCarriage || 0}
        newPrice={orderDetail?.exchangedMerchantShippingCost}
      />
    </div>
  )
}

export default M1SumaryBlock
