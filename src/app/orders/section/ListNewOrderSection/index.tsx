"use client"

import { EmptyOrderSection } from "../EmptyOrderSection"
import { LoadingSection } from "../LoadingSection"
import TotalAmountUnpaid from "../TotalAmountUnpaid"
import { Button, Checkbox, Form, Image, List, Modal, Radio, Space } from "antd"
import classNames from "classnames"
import { first, flattenDeep, get, isEmpty, last, map, sumBy } from "lodash"
import moment from "moment"
import { useSearchParams } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { css } from "@emotion/css"
import { faChevronRight, faTruck, faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useQueryClient } from "@tanstack/react-query"
import { Button as ButtonCustom, InputText } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useCurrency } from "@/hook/currency"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useCancelOrder, useCancelOrderUtxnk, useGetListOrderM26Infinity, useGetOrderReason } from "@/hook/useOrder"
import { useTranslateMutation } from "@/hook/useTranslate"
import { IOrderItem, OrderReason } from "@/type/Order"
import { isChinese } from "@/util/Common"
import { INFO_MARKETPLACE, ORDER_STATUS } from "@/util/constant"

interface Props {
  currentTab: string
  refetchCount: any
}

export const ListNewOrderSection: React.FC<Props> = ({ currentTab, refetchCount }) => {
  const searchParams = useSearchParams()
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const { setMessage } = useMessageNotification()

  const [form] = Form.useForm()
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
  const { data, fetchNextPage, isLoading, isFetching, refetch } = useGetListOrderM26Infinity(searchQuery)
  const { data: reasons } = useGetOrderReason()
  const orders = useMemo(() => flattenDeep(data?.pages.map((e) => e.data!)), [data?.pages])
  const [selectedOrder, setSelectedOrder] = useState<string[]>([])
  const [isLoadingTimeOut, setIsLoadingTimeout] = useState<boolean>(true)
  const [isOpenDrawerCancel, setIsOpenDrawerCancel] = useState<boolean>(false)
  const [orderSelected, setOrderSelected] = useState<any>()
  const [isLoadingCancel, setIsLoadingCancel] = useState<boolean>(false)
  const callCancelOrderUtxnk = useCancelOrderUtxnk()

  const totalOrders = useMemo(() => (!isEmpty(data?.pages) ? last(data?.pages)?.totalCount : 0), [data])

  const cancelOrder = useCancelOrder(orderSelected?.code)
  const queryClient = useQueryClient()

  const initFormValue = {
    reasonCode: first(reasons)?.code || "not_need_buy",
    comment: "",
  }

  const loadMoreData = async () => {
    if (isLoading || isFetching) {
      return
    }
    await fetchNextPage()
  }

  useEffect(() => {
    setIsLoadingTimeout(true)
    setTimeout(() => {
      setIsLoadingTimeout(false)
    }, 1500)
  }, [currentTab])

  const confirmCancelUtxnk = (data: any) => {
    Modal.confirm({
      title: "Huỷ Đơn Ủy Thác Xuất Nhập Khẩu",
      icon: null,
      closable: true,
      closeIcon: <FontAwesomeIcon icon={faXmark} className="text-gray_600" />,
      content: "Bạn có chắc chắn muốn huỷ đơn uỷ thác xuất nhập khẩu này?",
      okText: "Xác Nhận",
      cancelText: "Huỷ Bỏ",
      autoFocusButton: null,
      centered: true,
      onOk: () => {
        callCancelOrderUtxnk.mutateAsync(data?.code, {
          onSuccess: () => {
            setMessage("Hủy đơn ủy thác xuất nhập khẩu thành công")
            refetch()
            refetchCount()
          },
          onError: () => {
            setMessage("Hủy đơn ủy thác xuất nhập khẩu thất bại")
          },
        })
      },
      className: classNames(
        css({
          ".ant-modal-confirm-title": {
            textAlign: "center",
            fontSize: "14px",
            fontWeight: 600,
            color: "#1A1A1A",
          },
          ".ant-modal-content": {
            fontSize: "14px",
            color: "#5A5A5A",
            textAlign: "center",
            padding: "16px !important",
          },
          ".ant-modal-confirm-btns": {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            ".ant-btn-primary": {
              width: "100% !important",
              background: "#FF4000",
              color: "#fff",
              "&:hover": {
                background: "#FF5D27 !important",
              },
            },
            ".ant-btn-default": {
              width: "100% !important",
              background: "#fff",
              color: "#FF4000",
              border: "none !important",
              "&:hover": {
                background: "#FF4000 !important",
                color: "#fff !important",
              },
            },
          },
        })
      ),
    })
  }

  const totalMoneyNeedPaymentOnPage = useMemo(
    () =>
      sumBy(orders, (order: IOrderItem) => {
        if (!order?.eiOrder) {
          const totalAmount = order.totalValue + (order.totalM1Fee ?? 0) + (order.merchantShippingCost ?? 0)
          const depositOnDemandValue = (totalAmount / 100) * order.depositOnDemand! ?? 100
          return depositOnDemandValue
        } else {
          return 0
        }
      }),
    [orders]
  )

  const onCancelOrder = async (values: any) => {
    setIsLoadingCancel(true)
    try {
      await cancelOrder.mutateAsync({
        code: orderSelected.code,
        ...values,
      })
      queryClient.invalidateQueries({ queryKey: ["list_order_m26_infinity"] })
      setIsOpenDrawerCancel(false)
      setOrderSelected(null)
      setMessage("Hủy đơn hàng thành công")
    } catch (error: any) {
      if (error.response?.data?.title === "order_had_paid") setMessage("Đơn hàng đang trong quá trình xử lý, bạn vui lòng chờ thêm nhé")
      else setMessage("Hủy đơn hàng thất bại")
    } finally {
      setIsLoadingCancel(false)
    }
  }

  const { mutate: onTranslate, data: dataSupplier } = useTranslateMutation()

  useEffect(() => {
    if (orders) {
      const suppliers = map(orders, (item) => ({
        supplier: item.supplier || "",
        supplierId: item.supplierId || "",
      }))
      onTranslate({ data: suppliers })
    }
  }, [onTranslate, orders])

  return (
    <>
      {(isLoading || isFetching || isLoadingTimeOut) && isEmpty(orders) ? (
        <>{Array?.from({ length: 3 })?.map((item, index) => <LoadingSection key={index} />)}</>
      ) : (
        <>
          <div className="order-list-body bg-gray_50 no-scrollbar mb-[80px]">
            {isEmpty(orders) && !isLoadingTimeOut ? (
              <EmptyOrderSection />
            ) : (
              <InfiniteScroll
                dataLength={orders.length}
                next={loadMoreData}
                hasMore={orders.length < (totalOrders || 0)}
                loader={(orders.length !== 0 && orders?.length < (totalOrders || 0)) || isLoadingTimeOut || isEmpty(orders) ? <LoadingSection /> : false}
                scrollableTarget="scrollableDiv"
              >
                <List
                  dataSource={orders}
                  renderItem={(item, index) => {
                    const status = get(item, "status", "--")
                    const eiOrder = get(item, "eiOrder", false)
                    const orderItems = get(item, "orderItems", [])
                    const supplierTranslated = dataSupplier?.find((d) => d.supplierId === item.supplierId)

                    return (
                      <div
                        key={index}
                        className={`bg-white rounded-xl order-card mb-2 p-2 py-3 ${index === 0 ? "mt-2" : ""} grid gap-3 mx-2`}
                        onClick={() => (window.location.href = `/orders/${get(item, "code")}?status=${status}&eiOrder=${eiOrder}`)}
                      >
                        <div className="header flex justify-between items-center">
                          <div className="flex gap-2 text-sm" onClick={() => (window.location.href = `/orders/${get(item, "code")}?status=${status}&eiOrder=${eiOrder}`)}>
                            <Checkbox
                              className={"-mt-[1px]"}
                              checked={selectedOrder.includes(item?.code)}
                              onClick={(event) => {
                                event.stopPropagation()
                                if (selectedOrder.includes(item?.code)) {
                                  setSelectedOrder((prevState) => prevState?.filter((el) => el !== item?.code))
                                } else {
                                  setSelectedOrder((prevState) => [...prevState, item?.code])
                                }
                              }}
                            />{" "}
                            <img alt={""} src={INFO_MARKETPLACE[item?.marketplace as string]?.icon} className="h-6 w-[60px] border rounded-lg border-neutral_300" />
                            <div className={"flex items-center"}>Mã đơn: {get(item, "code")}</div>
                          </div>
                          <div className={`text-xs ${status === "NEW" ? "text-primary" : "text-red_700"}`}>{eiOrder && status === "NEW" ? "Chờ báo giá" : get(ORDER_STATUS, status, "--")}</div>
                        </div>
                        {eiOrder && (
                          <>
                            <div className="rounded bg-yellow_600 p-1 flex items-center w-fit">
                              <FontAwesomeIcon icon={faTruck} className="text-yellow_950" />
                              <span className="text-yellow_950 text-xs ml-1">Đơn hàng sử dụng dịch vụ uỷ thác xuất nhập khẩu</span>
                            </div>
                          </>
                        )}
                        <div className="text-xs font-medium">
                          Nhà cung cấp :{" "}
                          <span className="text-xs">{isChinese(item?.supplier as string) ? `${supplierTranslated?.supplier} (${supplierTranslated?.translated})` : "Người bán từ 1688"}</span>
                        </div>
                        <div className="product-info grid gap-2">
                          {map(orderItems, (orderItem: IOrderItem, indexOrderItem: number) => {
                            if (indexOrderItem >= 5) return null
                            const attributes = orderItem.attributes ? JSON.parse(orderItem.attributes || "") : []
                            return (
                              <div className="flex items-center relative gap-2" key={indexOrderItem}>
                                <div className="w-[86px] h-[86px] rounded relative aspect-square overflow-hidden">
                                  <Image
                                    height="100%"
                                    width="100%"
                                    className="object-contain rounded"
                                    preview={false}
                                    src={attributes?.find((att: any) => att.skuImageUrl)?.skuImageUrl ?? "/icons/sku-default.png"}
                                  />
                                </div>
                                <div>
                                  <div className="line-clamp-2 cursor-pointer text-left text-gray_900 relative font-normal leading-5 text-sm">{get(orderItem, "name")}</div>
                                  <div className="line-clamp-2 text-gray_600 text-xs font-normal leading-5 ">{attributes.map((att: any) => att.name + ":" + att.value).join(", ")} </div>
                                  <div className="mt-[6px] flex items-center justify-between">
                                    <div>
                                      <div className="flex items-center ">
                                        <div className="flex items-center justify-end mr-1">
                                          <div className="text-sm text-gray_900 text-right">{formatOriginCurrency(orderItem.wholeSalePriceOrigin)?.formattedAmount}</div>
                                        </div>
                                        <div className="text-xs text-gray_600 text-right">({convertOriginToTargetCurrency(orderItem.wholeSalePriceOrigin)?.formattedAmount})</div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-sm">
                                      <FontAwesomeIcon className="text-gray_600" icon={faXmark} /> {get(orderItem, "quantity")}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                        <div className="total-info font-normal text-xs text-gray_600 leading-5">
                          <div className="flex justify-between items-center">
                            <div className="">
                              <span className="mr-1">{`Tổng ${orderItems.length} loại sản phẩm`}</span>
                              {orderItems.length > 5 && (
                                // <Link href={`/orders/${get(item, "code")}`}>
                                <FontAwesomeIcon icon={faChevronRight} style={{ color: "#7d7e7e" }} />
                                // </Link>
                              )}
                            </div>
                            <div>{moment(get(item, "timestamp")).format("YYYY-MM-DD HH:mm:ss")}</div>
                          </div>
                          <div className="text-sm text-gray_900">
                            Tổng tiền:{" "}
                            <span className="text-primary text-base font-semibold">
                              {" "}
                              {
                                formatOriginCurrency(
                                  sumBy(orderItems, (iSum: any) => iSum?.wholeSalePriceOrigin * (iSum?.purchaseQuantity || iSum?.quantity)),
                                  true
                                )?.formattedAmount
                              }
                            </span>
                            <span className="text-gray_600 text-xs">
                              {" "}
                              (
                              {
                                convertOriginToTargetCurrency(
                                  sumBy(orderItems, (iSum: any) => iSum?.wholeSalePriceOrigin * (iSum?.purchaseQuantity || iSum?.quantity)),
                                  true
                                )?.formattedAmount
                              }
                              )
                            </span>
                          </div>
                        </div>
                        {eiOrder && status === "NEW" && (
                          <div className="mt-3 w-full">
                            <Button
                              className="w-full rounded text-sm bg-white text-gray_600 border border-neutral_400 hover:bg-neutral_100 h-8"
                              onClick={(event) => {
                                event.stopPropagation()
                                confirmCancelUtxnk(item)
                              }}
                            >
                              Huỷ đơn ủy thác xuất nhập khẩu
                            </Button>
                          </div>
                        )}
                        {status === "NEW" && !eiOrder && (
                          <div className=" flex items-center justify-between gap-4 my-3">
                            <Button
                              className={classNames(
                                "w-1/2 text-sm bg-white text-gray_900 border h-8",
                                css({
                                  borderRadius: "4px !important",
                                })
                              )}
                              onClick={(e) => {
                                e.stopPropagation()
                                setOrderSelected(item)
                                setIsOpenDrawerCancel(true)
                              }}
                            >
                              Huỷ đơn
                            </Button>
                            <Button
                              className={classNames(
                                "w-1/2 text-sm bg-orange_800 text-white border-none h-8",
                                css({
                                  borderRadius: "4px !important",
                                })
                              )}
                              onClick={(event) => {
                                event.stopPropagation()
                                window.location.href = `/order-payment?orders=${item?.code}`
                              }}
                            >
                              Thanh toán
                            </Button>
                          </div>
                        )}
                      </div>
                    )
                  }}
                />
              </InfiniteScroll>
            )}
          </div>
          {selectedOrder?.length > 0 && (
            <div className={"w-screen h-[72px] bg-white fixed bottom-[60px] p-4  border-[1px] border-l-0 border-r-0 border-solid border-neutral_300"}>
              <button
                onClick={() => {
                  window.location.href = `/order-payment?orders=${selectedOrder?.join(",")}`
                }}
                className="text-sm text-white rounded-lg bg-primary w-full h-[38px]"
              >
                {selectedOrder?.length > 1 ? `Thanh toán gộp những đơn này (${selectedOrder?.length})` : "Thanh toán"}
              </button>
            </div>
          )}
        </>
      )}
      {searchParams.get("statuses") !== "CANCELED" && orders.length >= 2 && totalMoneyNeedPaymentOnPage > 0 && <TotalAmountUnpaid amount={totalMoneyNeedPaymentOnPage} />}
      <Drawer
        rootClassName={css`
          .ant-drawer-body {
            padding: 8px 0 8px;
          }
        `}
        className="flex flex-col"
        placement={"bottom"}
        closable={false}
        onClose={() => setIsOpenDrawerCancel(!isOpenDrawerCancel)}
        open={isOpenDrawerCancel}
        key={"bottom"}
      >
        <div className="w-full flex mb-4 px-2">
          <div className="font-semibold text-base mx-auto w-fit">
            Huỷ đơn hàng <span className="text-primary">#{orderSelected?.code}</span>
          </div>
          <FontAwesomeIcon onClick={() => setIsOpenDrawerCancel(!isOpenDrawerCancel)} className="  text-[20px] text-gray_300" icon={faXmark} />
        </div>
        <div className="mt-4 p-2">
          <div className="flex items-center gap-2">
            <Image src={orderSelected?.avatar} width={64} height={64} alt="" className="rounded" />
            <div className="text-start">
              <div className="text-sm font-medium">{orderSelected?.totalQuantity} sản phẩm</div>
              <span className="text-gray_600 mt-1">
                Tổng tiền:{" "}
                <span className="text-primary font-medium">
                  {formatOriginCurrency(orderSelected?.totalValue)?.formattedAmount}{" "}
                  <span className={"text-gray_600 font-normal"}>({convertOriginToTargetCurrency(orderSelected?.totalValue)?.formattedAmount})</span>
                </span>
              </span>
            </div>
          </div>
          <Form onFinish={onCancelOrder} form={form} initialValues={initFormValue} className="mt-4 text-start text-gray_900">
            <Form.Item
              label={
                <div className="font-medium text-xs">
                  Ghi chú <span className="text-gray_300 font-normal">(Không bắt buộc)</span>
                </div>
              }
              name="comment"
            >
              <InputText placeholder="Nhập ghi chú" />
            </Form.Item>
            <Form.Item name="reasonCode" label={<div className="text-sm font-medium text-gray_900">Vui lòng chọn lý do huỷ:</div>}>
              <Radio.Group>
                <Space direction="vertical">
                  {reasons?.map((reason: OrderReason) => (
                    <Radio key={reason.code} value={reason?.code}>
                      {reason?.name}
                    </Radio>
                  ))}
                </Space>
              </Radio.Group>
            </Form.Item>
            <div className="flex justify-between gap-4">
              <ButtonCustom
                variant="delete"
                onClick={() => {
                  setIsOpenDrawerCancel(false)
                  setOrderSelected(null)
                }}
                size="large"
                className="flex-1 h-10 text-base leading-5 font-normal !shadow-none !text-gray_900"
                title="Huỷ bỏ"
              />
              <ButtonCustom loading={isLoadingCancel} htmlType="submit" size="large" className="flex-1 h-10 text-base leading-5 font-normal !shadow-none " title="Xác nhận" />
            </div>
          </Form>
        </div>
      </Drawer>
    </>
  )
}
