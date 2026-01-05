import { Checkbox, Form, Radio } from "antd"
import classNames from "classnames"
import React from "react"
import { InputPhoneNumber, InputText } from "@/component/DesignSystem/Basic"
import { classFormItem } from "@/util/Common"

interface Props {
  formRef: any
}

export const FormDeclareGeneral: React.FC<Props> = ({ formRef }) => {
  const renderLabelForm = (title: string) => <span className="text-xs text-gray_900 mb-1 font-semibold">{title}</span>

  const invoice = Form.useWatch("invoice", formRef)
  const type = Form.useWatch("type", formRef)

  return (
    <div>
      <Form.Item className={classNames(`m-0 ${classFormItem}`)} valuePropName="checked" name="invoice">
        <Checkbox className="text-xs text-gray_700">Nhận hoá đơn GTGT</Checkbox>
      </Form.Item>
      {invoice && (
        <>
          <Form.Item rules={[{ required: true, message: "Vui lòng lựa chọn mô hình kinh doanh" }]} className={classNames(`mb-2 ${classFormItem}`)} name="type">
            <Radio.Group
              options={[
                { label: <span className="text-xs text-gray_900">Doanh nghiệp</span>, value: "enterprise" },
                { label: <span className="text-xs text-gray_900">Hộ kinh doanh cá thể</span>, value: "household" },
                { label: <span className="text-xs text-gray_900">Cá nhân</span>, value: "personal" },
              ]}
            />
          </Form.Item>
          {["enterprise", "household"]?.includes(type) && (
            <>
              <Form.Item
                name="invoiceName"
                className={classNames(`mb-2 ${classFormItem}`)}
                label={renderLabelForm("Tên đơn vị")}
                rules={[{ required: true, message: "Tên đơn vị không được để trống" }]}
              >
                <InputText
                  placeholder="Tên đơn vị"
                  onBlur={(e) => {
                    if (e.target.value && !e.target.value.trim()) {
                      formRef.setFieldValue("invoiceName", "")
                    }
                  }}
                />
              </Form.Item>
              <Form.Item
                name="taxCode"
                className={classNames(`mb-2 ${classFormItem}`)}
                label={renderLabelForm("Mã số thuế")}
                rules={[
                  { required: true, message: "Mã số thuế không được để trống" },
                  () => ({
                    validator(_, value) {
                      const regexTaxCode = /^[0-9-]*$/
                      if (regexTaxCode.test(value)) {
                        return Promise.resolve()
                      } else if (value) {
                        return Promise.reject(new Error("Mã số thuế không đúng định dạng"))
                      }
                      return Promise.resolve()
                    },
                  }),
                ]}
              >
                <InputText maxLength={14} placeholder="Mã số thuế" />
              </Form.Item>
            </>
          )}
          {["household", "personal"]?.includes(type) && (
            <Form.Item
              name="invoiceDeputy"
              className={classNames(`mb-2 ${classFormItem}`)}
              label={renderLabelForm("Tên người đại diện")}
              rules={[{ required: true, message: "Tên người đại diện không được để trống" }]}
            >
              <InputText
                placeholder="Tên người đại diện"
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldValue("invoiceDeputy", "")
                  }
                }}
              />
            </Form.Item>
          )}
          <Form.Item
            name="address"
            id="address"
            className={classNames(`mb-2 ${classFormItem}`)}
            label={renderLabelForm("Địa chỉ")}
            rules={[{ required: true, message: "Địa chỉ không được để trống" }]}
          >
            <InputText
              placeholder="Địa chỉ"
              onBlur={(e) => {
                if (e.target.value && !e.target.value.trim()) {
                  formRef.setFieldValue("address", "")
                }
              }}
            />
          </Form.Item>
          <Form.Item
            name="email"
            className={classNames(`mb-2 ${classFormItem}`)}
            label={renderLabelForm("Email nhận hoá đơn điện tử")}
            rules={[
              { required: true, message: "Email nhận hoá đơn điện tử không được để trống" },
              { type: "email", message: "Email nhận hoá đơn điện tử không đúng định dạng" },
            ]}
          >
            <InputText
              placeholder="Email nhận hoá đơn điện tử"
              onBlur={(e) => {
                if (e.target.value && !e.target.value.trim()) {
                  formRef.setFieldValue("email", "")
                }
              }}
            />
          </Form.Item>
          <Form.Item
            name="phone"
            className={classNames(`mb-2 ${classFormItem}`)}
            label={renderLabelForm("Số điện thoại liên hệ")}
            rules={[
              { required: true, message: "Số điện thoại liên hệ không được để trống" },
              () => ({
                validator(_, value) {
                  const regexPhone = /^((\+?84)?|0?)[1-9]\d{6,8}$/
                  if (regexPhone.test(value)) {
                    return Promise.resolve()
                  } else if (value) {
                    return Promise.reject(new Error("Số điện thoại không đúng định dạng"))
                  }
                  return Promise.resolve()
                },
              }),
            ]}
          >
            <InputPhoneNumber placeholder="Số điện thoại liên hệ" />
          </Form.Item>
        </>
      )}
    </div>
  )
}
