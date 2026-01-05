import { Form, Modal, Radio } from "antd"
import TextArea from "antd/es/input/TextArea"
import { FC } from "react"
import { Button } from "@component/DesignSystem/Basic"
import { useMessageNotification } from "@hook/useMessageNotification"
import { useSearchFeedback } from "@hook/useSearchFeedback"
import { ICON_FEEDBACK_DISSATISFIED, ICON_FEEDBACK_SATISFIED, ICON_FEEDBACK_VERY_SATISFIED } from "@/public/icons"

type Props = {
  open?: boolean
  onCancel?: () => void
}

const options = [
  { label: "Rất hài lòng", value: "VERY_SATISFIED", icon: ICON_FEEDBACK_VERY_SATISFIED },
  { label: "Hài lòng", value: "SATISFIED", icon: ICON_FEEDBACK_SATISFIED },
  { label: "Không hài lòng", value: "DISSATISFIED", icon: ICON_FEEDBACK_DISSATISFIED },
]

export const ModalReport: FC<Props> = ({ open = true, onCancel }: Props) => {
  const { setMessage } = useMessageNotification()

  const { isPending, mutate: onReport } = useSearchFeedback({
    onSuccess: () => {
      setMessage("!Sabomall cảm ơn bạn đã gửi ý kiến")
    },
    onError: () => {
      setMessage("!Đã có lỗi xảy ra. Vui lòng thử lại sau")
    },
  })

  const onSubmit = (values: any) => {
    onReport(values)
    onCancel?.()
  }

  return (
    <Modal open={open} onCancel={onCancel} width={343} centered title={null} footer={null} classNames={{ content: "p-4  text-gray_900" }}>
      <Form className={"grid gap-4 text-center"} onFinish={onSubmit} initialValues={{ rate: "VERY_SATISFIED" }}>
        <span className="text-base font-medium">Đánh Giá Kết Quả Tìm Kiếm</span>
        <div className={"grid gap-2"}>
          <span>Hãy cho Sabomall biết được ý kiến của bạn về đánh giá kết quả tìm kiếm sản phẩm nhé</span>
          <Form.Item name={"rate"} className={"m-0 "}>
            <Radio.Group className={"grid gap-2 [&>label]:text-xs"}>
              {options.map((option, index) => (
                <Radio key={index} value={option.value} className={"flex items-center"}>
                  <div className={"flex items-center gap-2 "}>
                    <img src={option.icon} alt={option.label} className={"w-6 h-6"} />
                    <span className={""}>{option.label}</span>
                  </div>
                </Radio>
              ))}
            </Radio.Group>
          </Form.Item>
          <Form.Item name={"comment"} className={"m-0"}>
            <TextArea placeholder="Nhập ý kiến đóng góp của bạn" className={"rounded h-[100px]"} />
          </Form.Item>
        </div>
        <Form.Item>
          <Button loading={isPending} title={"Gửi ý kiến"} type={"primary"} size={"large"} className={"w-full"} htmlType={"submit"} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
