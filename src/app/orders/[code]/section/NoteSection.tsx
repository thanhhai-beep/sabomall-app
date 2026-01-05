import { Form } from "antd"
import TextArea from "antd/es/input/TextArea"
import { isEmpty } from "lodash"
import React, { useEffect, useState } from "react"
import { ModalUpdateNoteOrder } from "@app/orders/[code]/section/style"
import { faPenToSquare } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useMessageNotification } from "@hook/useMessageNotification"
import { useUpdateDetailOrderM26 } from "@hook/useOrder"
import { useQueryClient } from "@tanstack/react-query"

interface IProps {
  orderDetail: any
}
export const NoteSection = (props: IProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formRef] = Form.useForm()
  const callUpdateOrderDetailM26 = useUpdateDetailOrderM26()
  const [disable, setDisable] = useState(false)
  const [isNew, setIsNew] = useState(true)
  const { setMessage } = useMessageNotification()
  const queryClient = useQueryClient()
  const showModal = () => {
    setIsModalOpen(true)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
    formRef.resetFields()
  }

  useEffect(() => {
    setDisable(true)
    formRef.setFieldsValue({
      note: props?.orderDetail?.remark?.trim(),
    })
    setDisable(false)
  }, [formRef, props?.orderDetail, isModalOpen])

  const handleSubmit = () => {
    setDisable(true)
    callUpdateOrderDetailM26
      .mutateAsync({
        code: props?.orderDetail?.code,
        body: {
          code: props?.orderDetail?.code,
          services: props?.orderDetail?.services,
          addressId: props?.orderDetail?.addressId,
          depositOnDemand: props?.orderDetail?.depositOnDemand,
          remark: formRef.getFieldValue("note"),
        },
      })
      .then((result: any) => {
        if (!isEmpty(result)) {
          setIsModalOpen(false)
          setMessage("Cập nhật thành công")
          setDisable(false)
          setIsNew(true)
          queryClient.invalidateQueries({ queryKey: ["useGetDetailOrderNewM26"] })
        }
      })
  }

  return (
    <>
      <div className={"bg-white w-full p-2 flex flex-col gap-2"}>
        <div className={"flex gap-1 text-sm font-[510] items-center"}>
          <p className={"text-[#1A1A1A] m-0 grow"}>Ghi chú cho người bán</p>

          {props?.orderDetail?.status === "NEW" && (
            <div className={"flex text-[#B1B1B1]"} onClick={showModal}>
              <p className={" text-xs leading-[16px] m-0 font-[400]"}>{props?.orderDetail?.remark?.trim() === "" ? "Thêm ghi chú" : "Chỉnh sửa"}</p>
              {props?.orderDetail?.remark?.trim() !== "" && <FontAwesomeIcon icon={faPenToSquare} className={"w-[14px] h-[14px] ml-1"} />}
            </div>
          )}
        </div>

        {props?.orderDetail?.remark?.trim() !== "" && (
          <div>
            {props?.orderDetail?.remark?.split("\n")?.map((el: any, i: number) => (
              <p key={i} className={"m-0 text-[12px] text-[#1A1A1A] leading-5"}>
                {el}
              </p>
            ))}
          </div>
        )}
      </div>

      <ModalUpdateNoteOrder
        title="Ghi chú cho người bán"
        width={330}
        style={{ top: 250 }}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={() => (
          <button
            disabled={callUpdateOrderDetailM26.isPending || disable || isNew}
            onClick={() => {
              handleSubmit()
            }}
            className="text-sm text-white rounded-lg bg-primary w-full h-[38px] disabled:opacity-50"
          >
            Xác nhận
          </button>
        )}
      >
        <Form form={formRef} onChange={() => setIsNew(false)}>
          <Form.Item name={"note"}>
            <TextArea placeholder={"Thêm ghi chú"} autoSize={{ minRows: 1, maxRows: 3 }} />
          </Form.Item>
        </Form>
      </ModalUpdateNoteOrder>
    </>
  )
}
