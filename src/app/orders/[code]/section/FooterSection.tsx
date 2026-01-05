import { ModalConfirmReceived } from "../../container/style"
import { DrawConfirmRebuy } from "./ModalSection/DrawCofirmRebuy"
import { get, isEmpty } from "lodash"
import { useRouter } from "next/navigation"
import React, { useMemo, useState } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { useConfirmReceived, useOrderStatusNameMapping, useReBuyCart } from "@hook/useOrder"
import { ORDER_STATUS } from "@util/constant"
import { useMessageNotification } from "@/hook/useMessageNotification"

interface IProps {
  status: any
  orderDetail: any
}

export const FooterSection = (props: IProps) => {
  const { setMessage } = useMessageNotification()
  const router = useRouter()
  const statusNameMap = useOrderStatusNameMapping()
  const [openModal, setOpenModal] = useState(false)
  const [orderCode, setOrderCode] = useState("")
  const isM26Order = useMemo(() => ["NEW", "CANCELED"].includes(props?.status || ""), [props?.status])
  const callReBuy = useReBuyCart()
  const [isConfirmRebuy, setIsConfirmRebuy] = useState<boolean>(false)
  const [dataResponseRebuy, setDataResponseRebuy] = useState<any>({})

  const { mutate: mutateConfirm } = useConfirmReceived({
    orderCode,
    onSuccess: () => {
      router.push(`/orders/${orderCode}/?status=DELIVERED`)
    },
    queryKey: "order.detail_m1",
  })

  const handleOpenModal = (orderCode: string) => {
    setOpenModal(true)
    setOrderCode(orderCode)
  }

  const handleConfirmReceived = () => {
    setOpenModal(false)
    mutateConfirm()
  }

  const renderError = (data: string) => {
    switch (data) {
      case "out_of_stock":
        return "Sản phẩm đã hết hàng, vui lòng kiểm tra lại"
      case "too_manny_sku_in_cart":
        return "Giỏ hàng của bạn đã đạt đến giới hạn tối đa là 200 sản phẩm"
      case "invalid_quantity":
        return "Số lượng sản phẩm không hợp lệ"
      default:
        return "Thêm vào giỏ hàng thất bại, vui lòng thử lại"
    }
  }

  const handleReBuyOrder = () => {
    //@ts-ignore: Add google analytics
    window["gtag"]("event", "add_to_cart", {
      platform: "mobile_web",
      data: props.orderDetail.code,
    })

    callReBuy.mutateAsync(
      {
        code: props.orderDetail.code,
        data: {
          force: false,
        },
      },
      {
        onSuccess: (result: any) => {
          if (isEmpty(result?.data?.failList)) {
            const listSuccessSkus: any = []
            result?.data?.successList?.forEach((item: any) => {
              item?.skus?.forEach((iSku: any) => listSuccessSkus.push(iSku?.skuId))
            })
            setMessage("Thêm vào giỏ hàng thành công")
            router.push(`/cart?isRebuy=true&listSkus=${listSuccessSkus}`)
          } else {
            setIsConfirmRebuy(true)
            setDataResponseRebuy(result?.data)
          }
        },
        onError: (error: any) => {
          setMessage(renderError(error?.response?.data?.title))
        },
      }
    )
  }

  return (
    <>
      <div id="footerDetail" className={"border-t-[1px] border-neutral_300 border-solid fixed bottom-0 w-screen shadow-[0_-1px_6px_rgba(16,24,40,0.10)]"}>
        {props?.status !== "CANCELED" ? (
          <>
            {!props?.orderDetail?.eiOrder && (
              <div className={"bg-white h-[38px] py-2 px-4 flex justify-start items-center gap-1"}>
                <p className={"text-xs leading-5 text-[#7D7E7E]"}>Trạng thái hiện tại:</p>
                {isM26Order ? (
                  <p className={"text-sm text-primary"}>{get(ORDER_STATUS, props?.orderDetail?.status)}</p>
                ) : (
                  <p className={"text-sm text-primary"}>{statusNameMap ? statusNameMap[props?.orderDetail?.status] : get(ORDER_STATUS, props?.orderDetail?.status)}</p>
                )}
              </div>
            )}
            <div className="flex items-center">
              {isM26Order && !props?.orderDetail?.eiOrder && (
                <div className={"bg-white p-4  border-t-[1px] border-[#EBEBEB] border-solid  w-screen"}>
                  <Button
                    onClick={() => {
                      window.location.href = `/order-payment?orders=${props?.orderDetail?.code}`
                    }}
                    className={`h-10 text-base leading-[] font-normal`}
                    block
                    type="primary"
                    size="large"
                    title="Thanh toán"
                  />
                </div>
              )}
              {!isM26Order && props?.status == "DELIVERING" && props?.orderDetail?.totalUnpaid <= 0 && (
                <div className={"bg-white p-4 border-t-[1px] border-neutral_300 border-solid w-screen"}>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleOpenModal(props?.orderDetail?.code)
                    }}
                    variant="primary"
                    title="Đã nhận hàng"
                    size="large"
                    className="text-base font-normal w-full"
                  />
                </div>
              )}
              <div className={"flex items-center gap-x-2 bg-white p-4  border-t-[1px] border-neutral_300 border-solid  w-screen"}>
                {!isM26Order && (
                  <Button
                    variant="rebuy"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleReBuyOrder()
                    }}
                    title="Mua lại"
                    autoFocus={false}
                    loading={callReBuy.isPending}
                    size="large"
                  />
                )}
                {!isM26Order && props?.orderDetail?.totalUnpaid > 0 && ["PUTAWAY", "TRANSPORTING", "READY_FOR_DELIVERY", "DELIVERING"].includes(props?.orderDetail?.status) && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      window.location.href = `/order-payment?orders=${props?.orderDetail?.code}&status=settlement`
                    }}
                    variant="primary"
                    title="Tất toán"
                    disabled={props?.orderDetail?.status === "DELIVERING"}
                    size="large"
                    className="text-base font-normal w-full"
                  />
                )}
              </div>
            </div>
          </>
        ) : (
          <div className={`bg-white h-[54px] p-4 pl-8 flex justify-start items-center gap-1`}>
            <p className={"text-xs leading-5 text-gray_600"}>Trạng thái hiện tại:</p>
            <p className={"text-sm text-primary font-[510]"}>Đã huỷ</p>
          </div>
        )}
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
        <DrawConfirmRebuy
          isOpen={isConfirmRebuy}
          closeDrawer={() => {
            setDataResponseRebuy([])
            setIsConfirmRebuy(false)
          }}
          codeOrder={props?.orderDetail?.code}
          failList={dataResponseRebuy?.failList}
          successList={dataResponseRebuy?.successList}
        />
      </div>
    </>
  )
}
