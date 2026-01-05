"use client"

import { formCss } from "./style"
import { Button, Form, Input, message, Modal, Upload } from "antd"
import classNames from "classnames"
import { trim } from "lodash"
import { useState } from "react"
import { faFileSpreadsheet } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useRequestQuote } from "@/hook/useRepuestQuote"

const { TextArea } = Input

export const RequestQuote = (props: { visible: boolean; onCloseModal: () => void }) => {
  const [form] = Form.useForm()
  const [value, setValue] = useState("")
  const [success, setSuccess] = useState(false)
  const [dataForm, setDataForm] = useState<any>(null)
  const { mutate } = useRequestQuote()

  const handleCancel = () => {
    form.resetFields()
    setValue("")
    props.onCloseModal()
  }

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e
    }
    return e?.fileList
  }

  const beforeUpload = (file: any) => {
    const isExcel = file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || file.type === "application/vnd.ms-excel"
    const isWord = file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || file.type === "application/msword"
    const isImage = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]

    if (!isExcel && !isWord && !isImage.includes(file.type)) {
      message.error("Vui lòng sử dụng đúng định dạng (xlsx, docx, jpeg, jpg, png, gif, webp) tải lên !", 5)
      return Upload.LIST_IGNORE
    }

    return false
  }

  const handleInputChange = (e: any) => {
    const { value } = e.target
    form.setFieldsValue({ phoneNumber: value.replace(/[^0-9]/g, "").slice(0, 10) })
  }

  const validatePhoneNumber = (_: any, value: string) => {
    if (!value) {
      return Promise.resolve()
    }
    if (value.length !== 10) {
      return Promise.reject(new Error("Số điện thoại phải đúng 10 số!"))
    }
    if (value[0] !== "0") {
      return Promise.reject(new Error("Số điện thoại phải bắt đầu bằng số 0!"))
    }
    return Promise.resolve()
  }

  const onFinish = (values: any) => {
    const dataToSend = new FormData()
    dataToSend.append("content", values.content)
    dataToSend.append("fullName", values.fullName)
    dataToSend.append("phoneNumber", values.phoneNumber)
    if (values.files) {
      values.files.map((file: any) => {
        dataToSend.append("files", file.originFileObj)
      })
    }
    mutate(dataToSend, {
      onSuccess: (res) => {
        if (res) {
          setDataForm(values)
          props.onCloseModal()
          setSuccess(true)
          form.resetFields()
          setValue("")
        } else message.error("Có lỗi xãy ra vui lòng thử lại!")
      },
      onError: (err) => {
        console.log("Request error:", err)
        message.error("Có lỗi xãy ra vui lòng thử lại!")
      },
    })
  }

  const formatHidePhone = (text?: string) => {
    if (text) {
      const hiddenPart = text.slice(0, 4) + 'xxx' + text.slice(7);
      return hiddenPart;
    }
  }

  return (
    <div>
      <Modal title={<p className="my-0 text-center text-[18px]">Gửi yêu cầu</p>} open={props.visible} footer={null} onCancel={handleCancel} maskClosable={false} width={650} centered>
        <div className={classNames(formCss)}>
          <Form name="requestQuote" form={form} layout="vertical" autoComplete="off" onFinish={onFinish}>
            <div className="relative">
              <Form.Item label="Vui lòng cung cấp thông tin sau" name="content" rules={[{ required: true, message: "Vui lòng cung cấp thông tin sản phẩm!" }]}>
                <TextArea rows={7} autoSize={{ minRows: 7, maxRows: 7 }} className="relative z-10 bg-transparent" onBlur={(e) => form.setFieldsValue({ content: trim(e.target.value) })} onChange={(e) => setValue(e.target.value)} />
              </Form.Item>
              {!value && (
                <div className="absolute left-[11px] top-[34px] text-[#aaa] pointer-events-none">
                  <span>Gợi ý bạn có thể thêm các thông tin</span>
                  <ul className="m-0 pl-[25px]">
                    <li>Tên sản phẩm</li>
                    <li>Thuộc tính sản phẩm</li>
                    <li>Đường dẫn sản phẩm</li>
                    <li>Số lượng sản phẩm</li>
                    <li>Cân nặng, quy cách đóng gói</li>
                    <li>Ghi chú thêm</li>
                  </ul>
                </div>
              )}
            </div>
            <Form.Item name="files" valuePropName="fileList" getValueFromEvent={normFile}>
              <Upload className="block" multiple action={undefined} beforeUpload={beforeUpload}>
                <div className="!bg-neutral-100 border-[1px] border-dashed w-full rounded-lg px-4 py-6 flex justify-center items-center flex-col">
                  <FontAwesomeIcon icon={faFileSpreadsheet} className="text-[40px] text-gray-600" />
                  <p className="">Vui lòng kéo và thả file sản phẩm của bạn vào đây</p>
                  <p className="my-0 text-cyan-600 underline">Hoặc click vào đây để tải lên</p>
                  <p className="mb-0">Chỉ hỗ trợ các tệp Excel, Word và hình ảnh</p>
                </div>
              </Upload>
            </Form.Item>
            <Form.Item noStyle>
              <p className="mb-0">Chúng tôi sẽ gửi báo giá cho bạn thông qua Zalo.</p>
              <p className="mt-0">Hãy cung cấp số điện thoại Zalo bạn đang sử dụng.</p>
            </Form.Item>
            <div className="flex justify-between items-center gap-4">
              <div className="basis-1/2 shrink-0">
                <Form.Item name="fullName" rules={[{ required: true, message: "Vui lòng nhập tên!" }]} className="grow">
                  <Input placeholder="Tên của bạn" onBlur={(e) => form.setFieldsValue({ fullName: trim(e.target.value) })} />
                </Form.Item>
              </div>
              <div className="basis-1/2 shrink-0">
                <Form.Item name="phoneNumber" rules={[{ required: true, message: "Vui lòng nhập số điện thoại Zalo!" }, { validator: validatePhoneNumber }]} className="grow">
                  <Input placeholder="Nhập số điện thoại Zalo" onChange={handleInputChange} />
                </Form.Item>
              </div>
            </div>
            <div className="flex justify-center items-center gap-4">
              <Button className="min-w-[120px]" onClick={handleCancel}>
                Huỷ
              </Button>
              <Button type="primary" htmlType="submit" className="min-w-[120px]">
                Hoàn tất
              </Button>
            </div>
          </Form>
        </div>
      </Modal>
      <Modal title={<p className="my-0 text-center text-[18px]">Cảm ơn bạn</p>} open={success} footer={null} onCancel={() => setSuccess(false)} centered>
        <p className="my-0">Chúng tôi đã nhận được thông tin của bạn và sẽ liên hệ lại trong vòng 24 giờ qua số điện thoại Zalo {formatHidePhone(dataForm?.phoneNumber)}</p>
      </Modal>
    </div>
  )
}
