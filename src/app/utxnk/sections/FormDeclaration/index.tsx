import { FormDeclareImage } from "./FormDeclareImage"
import { Form, Radio, Tooltip } from "antd"
import classNames from "classnames"
import { find, findIndex, first, isEmpty } from "lodash"
import { SKU_DEFAULT } from "public/cart"
import React, { useEffect } from "react"
import { faCircleInfo, faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { InputText } from "@/component/DesignSystem/Basic"
import { Button } from "@/component/DesignSystem/Basic"
import { InputTextArea } from "@/component/DesignSystem/Basic/InputTextarea"
import { Select } from "@/component/DesignSystem/Basic/Select"
import { useCurrency } from "@/hook/currency"
import { IFormDataUtxnk } from "@/type/Utxnk"
import { classFormItem } from "@/util/Common"
import { vnFormatter } from "@/util/Currency"

interface Props {
  currentSetupData: IFormDataUtxnk
  listFormDeclare: any
  dataItems: IFormDataUtxnk[]
  setListFormDeclare: (data: any) => void
  setIsSetupDeclare: (data: boolean) => void
}
export const FormDeclaration: React.FC<Props> = ({ dataItems, currentSetupData, listFormDeclare, setListFormDeclare, setIsSetupDeclare }) => {
  const { formatOriginCurrency, rateValue } = useCurrency()
  const [formRef] = Form.useForm()

  useEffect(() => {
    if (!isEmpty(currentSetupData)) {
      const formEditDeclare = find(listFormDeclare, { itemId: currentSetupData?.itemId })
      const formCreateDeclare: IFormDataUtxnk = find(dataItems, { itemId: currentSetupData?.itemId }) || ({} as IFormDataUtxnk)
      if (!isEmpty(formEditDeclare)) {
        formRef.setFieldsValue({
          ...formEditDeclare,
        })
      } else {
        formRef.setFieldsValue({
          itemId: formCreateDeclare?.itemId,
          productName: formCreateDeclare?.productName,
          productImgs: [],
          quantity: formCreateDeclare?.quantity,
          currency: formCreateDeclare?.currency,
          price: formCreateDeclare?.price,
          memberPrice: formCreateDeclare?.memberPrice,
          condition: "new",
          uses: "",
          material: "",
          spec: "",
          brand: "",
          origin: "Made in China",
          unit: null,
          note: "",
          name: formCreateDeclare?.productName,
          totalValue: formCreateDeclare?.quantity * formCreateDeclare?.price,
          oldImages: formCreateDeclare?.productImgs,
        })
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSetupData, dataItems, listFormDeclare])

  const optionUnitForm = [
    { label: "Cái", value: "Cái" },
    { label: "Bộ", value: "Bộ" },
    { label: "Đôi", value: "Đôi" },
    { label: "Cuộn", value: "Cuộn" },
    { label: "Hộp", value: "Hộp" },
    { label: "Kg", value: "Kg" },
    { label: "Tấn", value: "Tấn" },
    { label: "Mét", value: "Mét" },
    { label: "Khác", value: "Khác" },
  ]

  const unit: any = Form.useWatch("unit", formRef) || []

  const renderTooltip = (tooltip: string) => {
    switch (tooltip) {
      case "uses":
        return <div className="text-white text-xs">Các sản phẩm có tên hoặc hình ảnh đã rõ công dụng thì có thể bỏ qua</div>
      case "origin":
        return <div className="text-white text-xs">Made in China (hoặc các quốc gia khác bằng tên chuẩn Quốc tế)</div>
      case "material":
        return (
          <ul className="text-white text-xs m-0 p-0 ml-4">
            <li>Vải gì (cotton, lụa, jean... không ghi vải chung chung) </li>
            <li>Da (da PU hay da thật, da thật ghi rõ da con gì) </li>
            <li>Gỗ (gỗ công nghiệp hay gỗ thịt, gỗ thịt ghi rõ gỗ cây gì) </li>
            <li>Kim loại ghi rõ sắt, thép, nhôm, đồng, inox... (không ghi kim loại chung chung)</li>
          </ul>
        )
      case "spec":
        return (
          <ul className="text-white text-xs m-0 p-0 ml-4">
            <li>Các thiết bị dùng điện (Máy móc, linh kiện điện tử, các thiết bị dùng điện): ghi rõ thông số kỹ thuật chi tiết (Model, Điện áp, công suất, ....)</li>
            <li>Loại sản phẩm khác thì điền kích thước sản phẩm</li>
            <li>Có dùng pin không</li>
          </ul>
        )
      case "brand":
        return (
          <ul className="text-white text-xs m-0 p-0 ml-4">
            <li>Điền đúng theo logo có trên sản phẩm hoặc bao bì thực tế</li>
            <li>{`Nếu không có ghi "Không"`}</li>
          </ul>
        )
      default:
        return ""
    }
  }

  const renderLabelForm = (title: string, subTitle?: string, tooltip?: string) => (
    <span className="text-xs text-gray_900 mb-1">
      <span className="font-semibold">{title}</span>
      {subTitle && <span className="text-gray_300 ml-1">{subTitle}</span>}
      {tooltip && (
        <Tooltip
          placement="topRight"
          overlayInnerStyle={{
            color: "#1A1A1A",
            borderRadius: 8,
            padding: "8px",
            width: "100%",
            maxWidth: "220px",
            left: "16px",
          }}
          rootClassName="max-w-2xl"
          color="#1A1A1A"
          title={renderTooltip(tooltip)}
          arrow
        >
          <FontAwesomeIcon icon={faCircleInfo} className="text-[10px] cursor-pointer text-gray_300 ml-1" />
        </Tooltip>
      )}
    </span>
  )

  const finishFormDeclare = (values: any) => {
    const newForm = listFormDeclare?.slice()
    const formEditDeclare = find(listFormDeclare, { itemId: currentSetupData?.itemId })
    if (!isEmpty(formEditDeclare)) {
      const indexForm = findIndex(listFormDeclare, { itemId: currentSetupData?.itemId })
      newForm[indexForm] = {
        ...values,
      }
      setListFormDeclare(newForm)
    } else {
      newForm.push(values)
      setListFormDeclare(newForm)
    }
    setIsSetupDeclare(false)
  }

  return (
    <Form onFinish={finishFormDeclare} form={formRef} layout="vertical">
      <div className="relative mt-[48px] bg-white pb-20 pt-1">
        <div className="flex flex-row gap-2 m-2">
          <img src={first(currentSetupData?.productImgs) ?? SKU_DEFAULT} className="w-[64px] h-[64px] rounded-xl" />
          <div className="flex flex-col gap-1 w-full">
            <Form.Item name="productName" className={classNames(`m-0 ${classFormItem}`)} rules={[{ required: true, message: "Tên sản phẩm không được để trống" }]}>
              <InputTextArea
                className="w-full"
                rows={3}
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      productName: "",
                    })
                  }
                }}
              />
            </Form.Item>
            <div className="flex flex-row justify-between items-center">
              <div className="flex flex-col gap-y-1">
                <div className="text-sm text-primary">
                  {formatOriginCurrency(currentSetupData?.memberPrice || currentSetupData?.price).formattedAmount}{" "}
                  <span className="text-xs text-gray_600">({vnFormatter((currentSetupData?.memberPrice || currentSetupData?.price) * Number(rateValue))})</span>
                </div>
              </div>
              <div className="text-xs text-gray_900 gap-[2px]">
                <FontAwesomeIcon icon={faXmark} className="text-[10px]" />
                {currentSetupData.quantity}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <Form.Item noStyle name="itemId"></Form.Item>
          <div className="m-2 text-xs text-gray_900 flex items-center">
            <div>Tải Ảnh </div>
            <Tooltip
              placement="topRight"
              overlayInnerStyle={{
                color: "#1A1A1A",
                borderRadius: 8,
                padding: "8px",
                width: "100%",
                maxWidth: "220px",
                left: "16px",
              }}
              rootClassName="max-w-2xl"
              color="#1A1A1A"
              arrow
              title={
                <ul className="text-white text-xs m-0 p-0 ml-4">
                  <li>File ảnh có dung lượng không quá 5Mb</li>
                  <li>Tối đa 5 ảnh tải lên</li>
                </ul>
              }
            >
              <FontAwesomeIcon icon={faCircleInfo} className="ml-1 text-gray_300" />
            </Tooltip>
          </div>
          <div className="m-2">
            <FormDeclareImage formRef={formRef} />
          </div>
          <div className="m-2 mt-4">
            <Form.Item rules={[{ required: true, message: "Vui lòng lựa chọn tình trạng" }]} className={classNames(`mb-4 ${classFormItem}`)} name="condition">
              <Radio.Group
                options={[
                  { label: <span className="text-xs text-gray_900">Mới 100%</span>, value: "new" },
                  { label: <span className="text-xs text-gray_900">Đã qua sử dụng</span>, value: "used" },
                ]}
              />
            </Form.Item>
          </div>
          <div className=" m-2 mt-4 grid gap-y-2">
            <Form.Item
              name="brand"
              className={classNames(`mb-2 ${classFormItem}`)}
              label={renderLabelForm("Thương hiệu, nhãn hiệu", "", "brand")}
              rules={[{ required: true, message: "Thương hiệu, nhãn hiệu không được để trống" }]}
            >
              <InputText
                placeholder="Thương hiệu, nhãn hiệu"
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      brand: "",
                    })
                  }
                }}
              />
            </Form.Item>
            <Form.Item
              name="origin"
              className={classNames(`mb-2 ${classFormItem}`)}
              label={renderLabelForm("Xuất xứ", "", "origin")}
              rules={[{ required: true, message: "Xuất xứ không được để trống" }]}
            >
              <InputText
                placeholder="Xuất xứ"
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      origin: "",
                    })
                  }
                }}
              />
            </Form.Item>
            <Form.Item
              name="material"
              className={classNames(`mb-2 ${classFormItem}`)}
              label={renderLabelForm("Chất liệu", "", "material")}
              rules={[{ required: true, message: "Chất liệu không được để trống" }]}
            >
              <InputText
                placeholder="Chất liệu"
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      material: "",
                    })
                  }
                }}
              />
            </Form.Item>
            <Form.Item name="unit" className={classNames(`mb-2 ${classFormItem}`)} label={renderLabelForm("Đơn vị tính", "")} rules={[{ required: true, message: "Đơn vị tính không được để trống" }]}>
              <Select placeholder="Đơn vị tính" size="large" options={optionUnitForm} showSearch />
            </Form.Item>
            {unit === "Khác" && (
              <Form.Item name="unit1" className={classNames(`mb-2 ${classFormItem}`)} rules={[{ required: true, message: "Đơn vị tính không được để trống" }]}>
                <InputText
                  placeholder="Đơn vị tính"
                  onBlur={(e) => {
                    if (e.target.value && !e.target.value.trim()) {
                      formRef.setFieldsValue({
                        unit1: "",
                      })
                    }
                  }}
                />
              </Form.Item>
            )}
            <Form.Item name="uses" className={classNames(`mb-2 ${classFormItem}`)} label={renderLabelForm("Công dụng", "(Không bắt buộc)", "uses")}>
              <InputTextArea
                placeholder="Công dụng"
                rows={3}
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      uses: "",
                    })
                  }
                }}
              />
            </Form.Item>
            <Form.Item
              name="spec"
              className={classNames(`mb-2 ${classFormItem}`)}
              label={renderLabelForm("Thông số kỹ thuật", "", "spec")}
              rules={[{ required: true, message: "Thông số kỹ thuật không được để trống" }]}
            >
              <InputTextArea
                rows={3}
                placeholder="Thông số kỹ thuật"
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      spec: "",
                    })
                  }
                }}
              />
            </Form.Item>
            <Form.Item name="note" className={classNames(`mb-2 ${classFormItem}`)} label={renderLabelForm("Ghi chú/ Yêu cầu khác", "(Không bắt buộc)")}>
              <InputTextArea
                rows={3}
                placeholder="Ghi chú/ Yêu cầu khác"
                onBlur={(e) => {
                  if (e.target.value && !e.target.value.trim()) {
                    formRef.setFieldsValue({
                      note: "",
                    })
                  }
                }}
              />
            </Form.Item>
          </div>
          <div className="fixed bottom-0 w-full bg-white p-4">
            <Button onClick={() => formRef.submit()} variant="primary" size="large" className="w-full" title="Hoàn tất kê khai" />
          </div>
        </div>
      </div>
    </Form>
  )
}
