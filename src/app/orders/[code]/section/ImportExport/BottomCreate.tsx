import { Modal } from "antd"
import classNames from "classnames"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { ModalConfirmReceived } from "@/app/orders/container/style"
import { Button } from "@/component/DesignSystem/Basic"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useCancelOrderUtxnk } from "@/hook/useOrder"
import { useCreateNormalOrder } from "@/hook/useUtxnk"

export const BottomCreate = ({ orderDetail, refetchOrder }: any) => {
  const { setMessage } = useMessageNotification()

  const [openModel, setOpenModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { mutate: mutateCreateNormalOrder, isPending: isLoadingCreate } = useCreateNormalOrder()
  const callCancelOrderUtxnk = useCancelOrderUtxnk()
  const router = useRouter()

  const handleConfirmCreate = () => {
    setIsLoading(true)
    mutateCreateNormalOrder(
      {
        code: orderDetail?.code,
        couponCode: orderDetail?.couponCode,
        addressId: orderDetail?.addressId,
        depositOnDemand: orderDetail?.depositOnDemand || 100,
      },
      {
        onError: (err) => {
          setIsLoading(false)
          setMessage(
            err?.response?.data?.title == "quantity_product_batch_size_invalid"
              ? "Số lượng sản phẩm chưa đạt quy định của người bán, vui lòng kiểm tra lại giỏ hàng"
              : "Đã có lỗi xảy ra, vui lòng thử lại sau"
          )
        },
      }
    )
  }

  const confirmCancelUtxnk = () => {
    Modal.confirm({
      title: "Huỷ Đơn Ủy Thác Xuất Nhập Khẩu",
      icon: null,
      closable: true,
      closeIcon: <FontAwesomeIcon icon={faXmark} className="text-gray_600" />,
      content: "Bạn có chắc chắn muốn huỷ đơn uỷ thác xuất nhập khẩu này?",
      okText: "Xác Nhận",
      cancelText: "Huỷ Bỏ",
      centered: true,
      onOk: () => {
        callCancelOrderUtxnk.mutateAsync(orderDetail?.code, {
          onSuccess: (result: any) => {
            setMessage("Hủy đơn ủy thác xuất nhập khẩu thành công")
            router.replace(`/orders/${result?.data?.code}?status=CANCELED&eiOrder=true`)
            refetchOrder()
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

  return (
    <>
      {orderDetail?.status === "NEW" && (
        <div className={"bg-white p-4 px-2 w-full fixed bottom-0 left-0 z-50"}>
          <div className="flex w-full items-center gap-x-2 justify-center">
            <Button
              onClick={(e) => {
                e.stopPropagation()
                confirmCancelUtxnk()
              }}
              variant="tertiary"
              title="Hủy đơn UTXNK"
              size="large"
              className={classNames("text-sm font-normal")}
            />
            <Button
              onClick={(e) => {
                e.stopPropagation()
                setOpenModal(true)
              }}
              variant="primary"
              title="Mua hàng thông thường"
              size="large"
              classNameTitle="truncate"
              className={classNames(
                "text-sm font-normal w-1/2",
                css({
                  padding: "0 8px !important",
                })
              )}
            />
          </div>
        </div>
      )}

      <ModalConfirmReceived
        open={openModel}
        title={<span className="text-gray_900 font-semibold text-base text-center flex justify-center leading-[22px] mt-2">Mua hàng thông thường</span>}
        okText={"Mua hàng ngay"}
        cancelText={"Huỷ"}
        onCancel={() => setOpenModal(false)}
        onOk={handleConfirmCreate}
        className={css({
          ".ant-modal-close": {
            top: "18px !important",
          },
        })}
        confirmLoading={isLoadingCreate || isLoading}
        centered
      >
        <span className="text-sm text-gray_900 flex justify-center text-center leading-[22px]">Khi xác nhận, đơn hàng sẽ được SaboMall chuyển đổi về chu trình đặt hàng thông thường cho bạn</span>
      </ModalConfirmReceived>
    </>
  )
}
