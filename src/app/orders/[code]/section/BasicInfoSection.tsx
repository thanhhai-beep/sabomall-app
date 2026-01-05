import { drawerStyle } from "./style"
import { Drawer } from "antd"
import dayjs from "dayjs"
import _, { get, isEmpty, last, uniqBy } from "lodash"
import { useParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { OrderStatusSection } from "@app/orders/[code]/section/ModalSection/OrderStatusSection"
import { TimelineDetailOrder } from "@app/orders/[code]/section/style"
import { faBoxOpenFull, faLocationDot, faTruck, faWeightHanging, faXmark } from "@fortawesome/pro-light-svg-icons"
import { faAngleRight, faTriangleExclamation } from "@fortawesome/pro-regular-svg-icons"
import { faCircleCheck } from "@fortawesome/pro-solid-svg-icons"
import { faSackDollar } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetDetailOrderM1Milestones, useOrderStatusNameMapping } from "@hook/useOrder"
import { LocationView } from "@type/Address"
import { flattenLocation, isChinese } from "@util/Common"
import { INFO_MARKETPLACE, ORDER_STATUS } from "@util/constant"
import { useCurrency } from "@/hook/currency"
import { Currency } from "@/recoil"

interface IProps {
  address: any
  status: string | null
  orderDetail: any
}

export const BasicInfoSection = (props: IProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const code = useParams()?.code as string
  const flattenedLocations = flattenLocation(props?.address?.location)
  const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const province = flattenedLocations.find((el: LocationView) => el.type === "PROVINCE")?.name
  const locationLevel1 = flattenedLocations[2]?.name
  const locationLevel2 = flattenedLocations[3]?.name
  const locationLevel3 = flattenedLocations?.length === 5 ? flattenedLocations[4]?.name : ""
  const statusNameMap = useOrderStatusNameMapping()
  const { formatCurrency } = useCurrency()
  // const isTransporting = ["MERCHANT_DELIVERING", "PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING", "DELIVERY_CANCELLED", "MIA"].includes(props?.status as string)

  const isM26Order = useMemo(() => ["NEW", "CANCELED"].includes(props?.status || ""), [props?.status])
  const { data: detailOrderM1MilestonsResponse } = useGetDetailOrderM1Milestones(code || "", !!code && code !== "" && !isM26Order, props?.orderDetail?.status)
  const dataMilestons = detailOrderM1MilestonsResponse?.data
  const [dataStatusOrder, setDataStatusOrder] = useState<any[]>([])

  useEffect(() => {
    setDataStatusOrder((prevState) =>
      uniqBy(
        [...prevState, { code: ["NEW"], time: props?.orderDetail?.createdAt }].filter((el) => !isEmpty(el?.time)),
        code
      )
    )
  }, [code, props?.orderDetail])

  useEffect(() => {
    if (!isM26Order && !isEmpty(dataStatusOrder)) {
      // check thời điểm chờ xử lý trong milstone
      const waitForProcessing = _.find(dataMilestons as any, (item) => {
        return ["DEPOSITED", "ACCEPTED", "PURCHASING", "PROCESSING", "PENDING", "INITIALIZE"].includes(item.status)
      })

      //check thời điểm chờ giao hàng
      const purchased = _.find(dataMilestons as any, { status: "PURCHASED" })

      // check thời điểm đang giao hàng in _milestones
      const merchantDelivering = _.find(dataMilestons as any, (item) => {
        return ["MERCHANT_DELIVERING", "PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING", "DELIVERY_CANCELLED", "MIA"].includes(item.status)
      })

      // check thời điểm đã giao hàng
      const delivered = _.find(dataMilestons as any, { status: "DELIVERED" })

      const newDataOrderStatus = [
        ...[dataStatusOrder[0]],
        { code: ["DEPOSITED", "ACCEPTED", "PURCHASING", "PROCESSING", "PENDING", "INITIALIZE"], time: waitForProcessing?.timestamp },
        { code: ["PURCHASED"], time: purchased?.timestamp },
        { code: ["MERCHANT_DELIVERING", "PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING", "DELIVERY_CANCELLED", "MIA"], time: merchantDelivering?.timestamp },
        { code: ["DELIVERED"], time: delivered?.timestamp },
      ]

      const result = []
      for (const item of newDataOrderStatus) {
        result.push(item)
        if (item?.code?.includes(props?.orderDetail?.status)) {
          break
        }
      }
      setDataStatusOrder(result)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataMilestons, props?.orderDetail])

  return (
    <>
      <div className={"bg-white w-full p-2 flex flex-col gap-4"}>
        <div className={"flex flex-col gap-1"}>
          <div className={"flex gap-1 text-sm font-[590]"}>
            <p className={"text-gray_900 m-0"}>Đơn hàng:</p>
            <p className={"text-primary m-0"}>{code}</p>
          </div>
          {!props.orderDetail?.eiOrder && (
            <>
              {/*<p className={"text-xs leading-[18px] text-gray_600 m-0"}>Người bán từ 1688</p>*/}
              <div className={"flex items-center gap-2 text-sm"}>
                {INFO_MARKETPLACE[props.orderDetail?.marketplace as string]?.icon && (
                  <img alt={""} src={INFO_MARKETPLACE[props.orderDetail?.marketplace as string]?.icon} className="h-6 w-[60px] border rounded-lg border-neutral_300" />
                )}

                {/*{INFO_MARKETPLACE[props?.orderDetail?.marketplace as string].text}*/}
                <span className="font-normal ml-1">
                  {" "}
                  {isChinese(props?.orderDetail?.supplier as string)
                    ? `${props?.orderDetail?.supplier} (${props?.orderDetail?.supplierTranslated})`
                    : `Người bán từ ${props.orderDetail?.marketplace?.name}`}
                </span>
              </div>
              <div className={"flex gap-1 text-xs"}>
                <FontAwesomeIcon icon={faSackDollar} className={"w-[14px] h-[14px] text-primary"} />
                <p className={"text-gray_900 m-0"}>
                  Thanh toán trước tiền vốn: <span className={"text-primary"}>{`${props?.orderDetail?.depositOnDemand}%`}</span>
                </p>
              </div>
            </>
          )}
        </div>

        {!["OUT_OF_STOCK", "CANCELED", "MIA", "DELIVERY_CANCELLED", "CANCELLED"].includes(props?.status as string) && (
          <div>
            <div className={"flex gap-1 text-sm font-[510] items-center"}>
              <FontAwesomeIcon icon={faBoxOpenFull} className={"w-4 h-4 text-gray_200"} />
              <p className={"text-gray_900 m-0 grow"}>Trạng thái đơn hàng</p>

              {props?.status !== "CANCELED" && props?.status !== "OUT_OF_STOCK" && (
                <div className={"flex text-gray_300"} onClick={() => setIsOpen(true)}>
                  <p className={" text-xs leading-[16px] m-0 font-[400]"}>Chi tiết</p>
                  <FontAwesomeIcon icon={faAngleRight} className={"w-4 h-4"} />
                </div>
              )}
            </div>
            <TimelineDetailOrder
              className={"mt-1"}
              items={[
                {
                  color: "#3AA175",
                  dot: <FontAwesomeIcon icon={faCircleCheck} className={"w-[12px] h-[12px] text-[11px] leading-[12px]"} />,
                  children: (
                    <div className={"block"}>
                      <p className={"text-[12px] text-green_900 leading-[20px] m-0 "}>
                        {!props.orderDetail?.eiOrder ? <>{statusNameMap && !isM26Order ? statusNameMap[props?.orderDetail?.status] : get(ORDER_STATUS, props?.orderDetail?.status)}</> : "Chờ báo giá"}
                      </p>
                      <p className={"text-[10px] text-gray_700 leading-[16px] m-0 "}>{dayjs(last(dataStatusOrder)?.time).format("YYYY-MM-DD HH:mm")}</p>
                    </div>
                  ),
                },
                {},
              ]}
            />
          </div>
        )}

        <div>
          <div className={"flex gap-2 text-sm font-[510] items-center"}>
            <FontAwesomeIcon icon={faLocationDot} className={"w-4 h-4 text-gray_200"} />
            <p className={"text-gray_900 m-0 grow"}>Địa chỉ nhận hàng</p>
          </div>
          {!isEmpty(props?.address) ? (
            <div className={"ml-5 mt-1"}>
              <div className={"flex gap-1 mb-1"}>
                <p className={"text-xs leading-5 font-[590] text-gray_700 m-0"}>{props?.address?.fullname}</p>
                <p className={"text-xs leading-5 text-gray_700 m-0"}>{props?.address?.phone}</p>
              </div>

              <p className={"text-[12px] leading-[15px] text-gray_600 m-0"}>
                {country === "VN"
                  ? `${props?.address?.detail}, ${props?.address?.location?.display}`
                  : `${province ? `${province}, ` : ""}${locationLevel1 ? `${locationLevel1}, ` : ""}${locationLevel2 ? `${locationLevel2}, ` : ""}${locationLevel3 ? `${locationLevel3}, ` : ""}${props
                      ?.address?.detail}`}
              </p>
            </div>
          ) : (
            <span className="text-xs text-gray_700 ml-6">---</span>
          )}
        </div>

        {!props.orderDetail?.eiOrder && (
          <>
            <div>
              <div className={"flex gap-1 text-sm font-[510] items-center"}>
                <FontAwesomeIcon icon={faTruck} className={"w-4 h-4 text-gray_200"} />
                <p className={"text-gray_900 m-0 grow"}>Vận chuyển</p>
              </div>

              <div className={"ml-5 mt-1"}>
                <div className={"flex gap-1 mb-1"}>
                  <p className={"text-xs leading-5 text-gray_700 m-0"}>{country === "CN" ? "Tự chọn đơn vị vận chuyển" : "Qua đối tác của Sabomall"}</p>
                </div>
              </div>
            </div>
          </>
        )}

        <div>
          <div className={"flex gap-1 text-sm font-[510] items-center"}>
            <FontAwesomeIcon icon={faWeightHanging} className={"w-4 h-4 text-gray_200"} />
            <p className={"text-gray_900 m-0 grow"}>Trọng lượng{props?.orderDetail?.volumetric ? "/Thể tích" : ""}</p>
          </div>

          <div className={"ml-5 mt-1"}>
            <div className={"flex gap-1 mb-1"}>
              <p className={"text-xs leading-5 text-gray_700 m-0"}>
                {props?.orderDetail?.actualWeight ? `${props?.orderDetail?.actualWeight}kg` : "Đang tính"}
                {props?.orderDetail?.volumetric ? `/${formatCurrency(props?.orderDetail?.volumetric, Currency.VND, false).formattedAmount}cm3` : ""}
              </p>
            </div>
          </div>
        </div>

        {props?.orderDetail?.status === "DELIVERING" && props?.orderDetail?.totalUnpaid > 0 && (
          <div className="border border-yellow_900 bg-yellow_100 rounded w-full px-2 py-1">
            <FontAwesomeIcon icon={faTriangleExclamation} className="text-yellow_900 text-xs float-left mt-0.5" />
            <div className="text-xs font-normal text-gray_900 indent-1">Đơn hàng đang được giao tới bạn, vui lòng thanh toán số tiền còn thiếu cho Đơn vị vận chuyển nhé!</div>
          </div>
        )}
      </div>

      <Drawer rootClassName={drawerStyle} className="flex flex-coll" placement={"bottom"} closable={false} onClose={() => setIsOpen(false)} open={isOpen} key={"bottom"}>
        <div className="w-full flex relative mb-4">
          <div className="font-semibold text-base mx-auto w-fit">Trạng thái đơn hàng</div>
          <FontAwesomeIcon onClick={() => setIsOpen(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
        </div>

        <OrderStatusSection statuses={dataStatusOrder} isIEOrder={props.orderDetail?.eiOrder} />

        <button
          onClick={() => {
            setIsOpen(false)
          }}
          className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-4 mb-2"
        >
          Xác nhận
        </button>
      </Drawer>
    </>
  )
}
