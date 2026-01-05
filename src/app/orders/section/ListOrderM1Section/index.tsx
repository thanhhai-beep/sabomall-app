"use client"

import { ModalConfirmReceived } from "../../container/style"
import { EmptyOrderSection } from "../EmptyOrderSection"
import TotalAmountUnpaid from "../TotalAmountUnpaid"
import { Drawer, List } from "antd"
import { filter, find, flattenDeep, isEmpty, last, sumBy, uniqueId } from "lodash"
import { useSearchParams } from "next/navigation"
import { FC, useEffect, useMemo, useState } from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { FooterBlock } from "@app/orders/section/ListOrderM1Section/block/footerBlock"
import { InfoBlock } from "@app/orders/section/ListOrderM1Section/block/infoBlock"
import { OrderBlock } from "@app/orders/section/ListOrderM1Section/block/orderBlock"
import { drawerStyle } from "@app/orders/section/ListOrderM1Section/style"
import { LoadingSection } from "@app/orders/section/LoadingSection"
import { faCircleInfo } from "@fortawesome/pro-regular-svg-icons"
import { faClose } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { useConfirmReceived, useGetListOrderM1Infinity, useOrderStatusNameMapping } from "@hook/useOrder"
import useQueryParams from "@/hook/useQueryParams"
import { Currency } from "@/recoil"
import { IDataOrderInfinity } from "@/type/Order"
import { formatNumber } from "@/util/Common"

const initialData: IDataOrderInfinity = {
  pages: [
    {
      data: [],
      pageCount: 1,
      pageNumber: 1,
    },
  ],
  pageParams: {},
}

interface Props {
  currentTab: string
  isActiveSearch?: boolean
  setIsActiveSearch?: (value: boolean) => void
}

const statusesNeedPaid = ["PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING"]
const statusPacking = ["MERCHANT_DELIVERING", "PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING", "DELIVERY_CANCELLED", "MIA"]

export const ListOrderM1Section: FC<Props> = ({ currentTab, isActiveSearch, setIsActiveSearch }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency, formatCurrency } = useCurrency()
  const statusNameMap = useOrderStatusNameMapping()
  const searchParams = useSearchParams()
  const [orderCode, setOrderCode] = useState("")
  const { setQueryParams } = useQueryParams()
  const searchQuery = useMemo(
    () => ({
      ...Object.fromEntries(searchParams.entries()),
      statuses: searchParams.get("statuses") || "NEW",
      size: parseInt(searchParams.get("size") || "4"),
      page: parseInt(searchParams.get("page") || "1") - 1,
      sort: "createdAt:desc",
    }),
    [searchParams]
  )

  const { data, fetchNextPage, isFetching, isLoading } = useGetListOrderM1Infinity(initialData, searchQuery)
  const { mutate: mutateConfirm } = useConfirmReceived({
    orderCode,
    queryKey: "list_order_m1_infinity",
  })
  const orders = useMemo(() => flattenDeep(data?.pages?.filter((e) => !isEmpty(e.data))?.map((e) => e.data!)), [data?.pages])

  const [open, setOpen] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [quantity, setQuantity] = useState({ orderedQuantity: null, purchasedQuantity: null, receivedQuantity: null })
  const [checkService, setCheckService] = useState(false)
  const numberBreakUI = 100
  const totalOrders = useMemo(() => (!isEmpty(data?.pages) ? last(data?.pages)?.totalCount : 0), [data])
  const [isLoadingTimeOut, setIsLoadingTimeout] = useState<boolean>(true)

  useEffect(() => {
    setIsLoadingTimeout(true)
    setTimeout(() => {
      setIsLoadingTimeout(false)
    }, 1500)
  }, [currentTab, isActiveSearch])

  useEffect(() => {
    if (searchParams.get("needPaid") === "true") {
      setIsActiveSearch?.(true)
    }
  }, [searchParams, setIsActiveSearch])

  const loadMoreData = async () => {
    if (isLoading || isFetching) {
      return
    }
    await fetchNextPage()
  }

  const handleOpenModal = (orderCode: string) => {
    setOpenModal(true)
    setOrderCode(orderCode)
  }

  const handleConfirmReceived = () => {
    setOpenModal(false)
    mutateConfirm()
  }

  const totalMoneyNeedPaymentOnPage = useMemo(
    () => sumBy(orders, (order) => (["PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING"].includes(order.status) ? (Number(order.totalUnpaid!) > 0 ? order.totalUnpaid! : 0) : 0)),
    [orders]
  )

  return (
    <>
      {currentTab === "transporting" && (
        <div className="flex mt-2 px-2 gap-x-2">
          <div
            onClick={() => {
              setQueryParams({ statuses: statusPacking?.join(","), needPaid: undefined })
              setIsActiveSearch?.(false)
            }}
            className={`rounded-xl border border-neutral_300 text-xs text-gray_700 px-3 py-1 ${!isActiveSearch ? "border-primary text-primary bg-orange_50" : ""}`}
          >
            Tất cả
          </div>
          <div
            onClick={() => {
              setQueryParams({ statuses: statusesNeedPaid?.join(","), needPaid: true })
              setIsActiveSearch?.(true)
            }}
            className={`rounded-xl border border-neutral_300 text-xs text-gray_700 px-3 py-1 ${isActiveSearch ? "border-primary text-primary bg-orange_50" : ""}`}
          >
            Chờ tất toán
          </div>
        </div>
      )}
      {(isLoading || isLoadingTimeOut) && isEmpty(orders) ? (
        <>{Array?.from({ length: 3 })?.map((item, index) => <LoadingSection key={index} />)}</>
      ) : (
        <div className="order-list-body bg-gray_50 no-scrollbar mb-[80px]">
          {isEmpty(orders) && !isLoadingTimeOut ? (
            <EmptyOrderSection isActiveSearch={isActiveSearch} />
          ) : (
            <InfiniteScroll
              dataLength={orders.length}
              next={loadMoreData}
              hasMore={orders.length < totalOrders}
              loader={(orders.length !== 0 && orders?.length < totalOrders) || isLoadingTimeOut || isEmpty(orders) ? <LoadingSection /> : false}
              scrollableTarget="scrollableDiv"
            >
              <List
                dataSource={orders}
                renderItem={(item, index) => {
                  const orderedQuantity = formatCurrency(item?.orderedQuantity, Currency.VND, false).formattedAmount
                  const purchasedQuantity = item?.purchasedQuantity != null ? formatCurrency(item?.purchasedQuantity, Currency.VND, false).formattedAmount : "---"
                  const hasDomesticShipping = isEmpty(find(item?.services, (el) => el?.code === "domestic_shipping"))
                  const hasNonStandardShipping = !isEmpty(filter(item?.services, (el) => el?.code !== "standard_shipping" && el?.code !== "standard_shipping_6m"))
                  const receivedQuantity = item?.receivedQuantity != null ? formatCurrency(item?.receivedQuantity, Currency.VND, false).formattedAmount : "---"

                  const displayString = `${orderedQuantity}/${purchasedQuantity} ${hasDomesticShipping && hasNonStandardShipping ? `/${receivedQuantity}` : ""}`
                  return (
                    <div
                      key={uniqueId("_order-item-m1-")}
                      className={`bg-white rounded-xl order-card mb-2 p-2 py-3 ${index === 0 ? "mt-2" : ""} flex flex-col gap-3 mx-2`}
                      onClick={() => (window.location.href = `/orders/${item?.code}?status=${item?.status}`)}
                    >
                      <OrderBlock
                        marketplace={item?.marketplace}
                        orderCode={item?.code}
                        orderStatus={item?.status}
                        time={item?.timestamp}
                        orderImage={item?.image || "/icons/sku-default.png"}
                        statusNameMap={statusNameMap}
                      />
                      <div className={"grid grid-cols-2 gap-3"}>
                        <div className={"flex"}>
                          <div
                            onClick={(event) => {
                              event.stopPropagation()
                              setOpen(true)
                              setCheckService(
                                isEmpty(item?.services?.find((el: any) => el?.code === "domestic_shipping")) &&
                                  !isEmpty(item?.services?.filter((el: any) => el?.code !== "standard_shipping" && el?.code !== "standard_shipping_6m"))
                              )
                              setQuantity((prevState) => ({
                                ...prevState,
                                orderedQuantity: item?.orderedQuantity,
                                purchasedQuantity: item?.purchasedQuantity,
                                receivedQuantity: item?.receivedQuantity,
                              }))
                            }}
                          >
                            <p className={"text-gray_600 text-xs leading-5 m-0"}>Số lượng:</p>
                            <div className={"flex gap-1 items-center"}>
                              <p className={`text-gray_900 text-xs leading-[22px] m-0 mt-1 font-medium`}>{displayString}</p>
                              <FontAwesomeIcon icon={faCircleInfo} className={"text-gray_300 -mb-1"} />
                            </div>
                          </div>
                        </div>
                        <InfoBlock title={"Số lượng vận đơn"} content={item.totalPackages || "Đang cập nhật"} />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <InfoBlock title={"Trọng lượng"} content={item?.actualWeight ? formatNumber(item?.actualWeight) + "kg" : "Đang tính"} />
                        {item?.volumetric ? <InfoBlock title={"Thể tích"} content={`${formatCurrency(item?.volumetric || 0, Currency.VND, false).formattedAmount}cm3`} /> : ""}
                      </div>
                      {isEmpty(item?.services?.find((el: any) => el?.code === "domestic_shipping")) &&
                        !isEmpty(item?.services?.filter((el: any) => el?.code !== "standard_shipping" && el?.code !== "standard_shipping_6m")) && (
                          <InfoBlock
                            title={"Dịch vụ"}
                            content={
                              item?.services
                                ? item?.services
                                    ?.filter((el: any) => el?.code !== "standard_shipping" && el?.code !== "standard_shipping_6m")
                                    ?.map((el: any) => el?.name)
                                    .join(" | ")
                                : ""
                            }
                            className={"col-span-3"}
                          />
                        )}
                      <div className={"grid grid-cols-3 gap-3"}>
                        <InfoBlock
                          title={`${item?.totalUnpaid < 0 ? "Tiền thừa" : "Cần thanh toán"}`}
                          content={
                            <>
                              <div className={`mr-1 ${Math.abs(item?.totalUnpaid) > numberBreakUI ? "" : "inline"}`}>{`${formatOriginCurrency(Math.abs(item?.totalUnpaid))?.formattedAmount}`}</div>
                              <div className={`text-gray_600 text-[10px] ${Math.abs(item?.totalUnpaid) > numberBreakUI ? "-mt-1" : "inline"}`}>
                                ({`${convertOriginToTargetCurrency(Math.abs(item?.totalUnpaid))?.formattedAmount}`})
                              </div>
                            </>
                          }
                          className={"col-span-2"}
                          classNameContent={item?.totalUnpaid < 0 ? "text-green_900" : "text-red_800"}
                        />
                        <InfoBlock
                          title={"Đã thanh toán"}
                          content={
                            <>
                              <div className={`text-gray_900 mr-1 ${Math.abs(item?.totalPaid) > numberBreakUI ? "" : "inline"}`}>{`${formatOriginCurrency(item?.totalPaid || 0)
                                ?.formattedAmount}`}</div>
                              <div className={`text-gray_600 text-[10px] ${Math.abs(item?.totalPaid) > numberBreakUI ? "-mt-1" : "inline"} `}>
                                ({`${convertOriginToTargetCurrency(item?.totalPaid || 0)?.formattedAmount}`})
                              </div>
                            </>
                          }
                        />
                      </div>
                      <FooterBlock
                        total={item?.grandTotal}
                        formatOriginCurrency={formatOriginCurrency}
                        convertOriginToTargetCurrency={convertOriginToTargetCurrency}
                        totalUnpaid={item?.totalUnpaid}
                        orderStatus={item?.status}
                        handleOpenModal={handleOpenModal}
                        orderCode={item?.code}
                        totalPackages={item?.totalPackages}
                      />
                    </div>
                  )
                }}
              />
            </InfiniteScroll>
          )}
        </div>
      )}
      <Drawer
        rootClassName={drawerStyle}
        title={
          <div className={"text-center relative"}>
            <div className={"text-[14px]"}>Số lượng sản phẩm</div>
            <FontAwesomeIcon onClick={() => setOpen(false)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
          </div>
        }
        closeIcon={null}
        open={open}
        placement={"bottom"}
        height={"auto"}
        onClose={() => setOpen(false)}
        destroyOnClose
      >
        <div className={"flex flex-col gap-4 h-auto items-start justify-start mb-20"}>
          <div className={"w-full flex justify-between items-center"}>
            <p className={"text-gray_600 text-[14px] leading-5 m-0"}>Số lượng đặt</p>
            <p className={"text-gray_900 text-[14px] leading-5 m-0"}>{`${
              quantity?.orderedQuantity ? `${formatCurrency(quantity?.orderedQuantity, Currency.VND, false).formattedAmount} sản phẩm` : "---"
            }`}</p>
          </div>
          <div className={"w-full flex justify-between items-center"}>
            <p className={"text-gray_600 text-[14px] leading-5 m-0"}>Số lượng giao</p>
            <p className={"text-gray_900 text-[14px] leading-5 m-0"}>{`${
              quantity?.purchasedQuantity ? `${formatCurrency(quantity?.purchasedQuantity, Currency.VND, false).formattedAmount} sản phẩm` : "---"
            }`}</p>
          </div>
          {checkService && (
            <div className={"w-full flex justify-between items-center"}>
              <p className={"text-gray_600 text-[14px] leading-5 m-0"}>Số lượng kiểm</p>
              <p className={"text-gray_900 text-[14px] leading-5 m-0"}>{`${
                quantity?.receivedQuantity ? `${formatCurrency(quantity?.receivedQuantity, Currency.VND, false).formattedAmount} sản phẩm` : "---"
              }`}</p>
            </div>
          )}
        </div>
        <div className={"w-full bg-primary text-[14px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"} onClick={() => setOpen(false)}>
          Xác nhận
        </div>
      </Drawer>

      <ModalConfirmReceived
        open={openModal}
        title={<span className="text-gray_900 font-semibold text-sm text-center flex justify-center leading-[22px]">Đã nhận hàng</span>}
        okText={"Xác nhận"}
        cancelText={"Huỷ"}
        onCancel={() => setOpenModal(false)}
        onOk={handleConfirmReceived}
        centered
      >
        <div className="flex flex-col items-center justify-center gap-5 text-sm text-gray_700 ">
          <span className="leading-[22px] text-center ">Khi xác nhận đã nhận hàng, SaboMall hiểu rằng Bạn đã kiểm tra, chắc chắn hài lòng với sản phẩm và đơn hàng sẽ được hoàn tất.</span>
          <span className="leading-[22px] text-center ">
            Nếu có bất kỳ vấn đề nào với đơn hàng, Bạn vẫn có thể tạo khiếu nại trong vòng 03 ngày kể từ thời điểm đơn vị giao vận giao hàng thành công. Cảm ơn Bạn đã sử dụng dịch vụ của SaboMall!
          </span>
        </div>
        {/* <span className="text-sm text-gray_700 flex justify-center text-center leading-[22px]">Sau khi xác nhận Đã nhận hàng, chúng tôi sẽ không xử lý Khiếu nại của bạn theo Quy định chính sách</span> */}
      </ModalConfirmReceived>
      {searchParams?.get("statuses")?.includes("PUTAWAY") && orders.length >= 2 && totalMoneyNeedPaymentOnPage > 0 && <TotalAmountUnpaid amount={totalMoneyNeedPaymentOnPage} />}
    </>
  )
}
