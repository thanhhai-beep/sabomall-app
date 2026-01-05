import { Button as ButtonAntD, Modal, ModalProps } from "antd"
import classNames from "classnames"
import { useParams } from "next/navigation"
import { useRef } from "react"
import { css } from "@emotion/css"
import { Button } from "@/component/DesignSystem/Basic"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useGetTicketDetail, useTicketArchive } from "@/hook/useTicketDetail"

type TicketArchiveConfirmProps = {} & ModalProps

function TicketArchiveConfirm(props: TicketArchiveConfirmProps) {
  const { code } = useParams()
  const ticketDetailQuery = useGetTicketDetail(code as string)
  const archiveTicketMutation: any = useTicketArchive()
  const { setMessage } = useMessageNotification()
  const btnRef = useRef<any>(null)

  return (
    <>
      <Modal {...props} title={"Đóng Khiếu Nại"} footer={null} centered destroyOnClose className={classNames("px-4", modelStyled)}>
        <div className="font-lg text-[#5A5A5A] flex justify-center">
          <span>Bạn có chắc chắn muốn đóng khiếu nại này? </span>
        </div>
        <div className="flex mt-4 gap-2">
          <div className="w-1/2">
            <Button
              variant="tertiary"
              size="large"
              title="Huỷ Bỏ"
              onClick={(e: any) => props.onCancel && props.onCancel(e)}
              className="w-full rounded-lg !h-10 !border-none text-primary shadow-none"
            />
          </div>
          <div className="w-1/2">
            <ButtonAntD
              ref={btnRef}
              className={classNames(
                "bg-primary text-white hover:bg-orange_700 focus:bg-orange_900 !border-none shadow-none",
                "disabled:!bg-wax-flower-300 disabled:!text-white disabled:border disabled:!border-wax-flower-300 disabled:cursor-not-allowed",
                "w-full !h-10 rounded-lg"
              )}
              onClick={(e: any) => {
                btnRef.current?.setAttribute("disabled", "disabled")
                archiveTicketMutation.mutate(code, {
                  onSuccess: () => {
                    props.onCancel && props.onCancel(e)
                    setMessage("Đóng khiếu nại thành công")
                    ticketDetailQuery.refetch()
                  },
                  onError: (error: any) => {
                    if (error?.response?.data?.title === "claim_status_close") {
                      setMessage("Khiếu nại đã được đóng. Vui lòng kiểm tra lại")
                    } else setMessage("Đã có lỗi xảy ra. Vui lòng thử lại sau")
                  },
                })
              }}
              loading={archiveTicketMutation.isLoading}
              disabled={archiveTicketMutation.isLoading}
            >
              Xác Nhận
            </ButtonAntD>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default TicketArchiveConfirm

const modelStyled = css({
  ".ant-modal-content": {
    padding: `16px`,
  },
  ".ant-modal-title": {
    display: "flex",
    justifyContent: "center",
  },
})
