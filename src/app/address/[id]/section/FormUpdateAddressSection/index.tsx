import { Checkbox, Form, Space, Spin } from "antd"
import Link from "next/link"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import { LoadingOutlined } from "@ant-design/icons"
import { ButtonDeleteAddress, ModalDeleteAddress } from "@app/address/[id]/section/FormUpdateAddressSection/style"
import { FormAddress, InputTextAddress } from "@app/address/create/section/FormCreateAddressSection/style"
import { Button } from "@component/DesignSystem/Basic"
import { FloatLabel } from "@component/DesignSystem/Basic/FloatLabel"
import { Message } from "@component/DesignSystem/Basic/Message"
import { SelectLocation } from "@component/SelectLocation"
import { faCircleInfo } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useDeleteAddress, useUpdateAddressDetail } from "@hook/useAddress"
import { LocationView } from "@type/Address"
import { checkPhone, flattenLocation } from "@util/Common"

interface IProps {
  detailAddress: any
  isLoading: boolean
  addressList: Array<any>
}

export const FormUpdateAddressSection = (props: IProps) => {
  const { id } = useParams()
  const [formRef] = Form.useForm()
  const detailAddress = props?.detailAddress
  const flattenedLocations = flattenLocation(detailAddress?.location)
  const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const province = flattenedLocations.find((el: LocationView) => el.type === "PROVINCE")?.code
  const locationLevel1 = flattenedLocations[2]?.code
  const locationLevel2 = flattenedLocations[3]?.code
  const locationLevel3 = flattenedLocations?.length === 5 ? flattenedLocations[4]?.code : ""
  const callUpdateAddress = useUpdateAddressDetail(id || "")
  const callDeleteAddress = useDeleteAddress()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDisable, setIsDisable] = useState(false)
  const [isDisableButtonDelete, setIsDisableButtonDelete] = useState(false)
  const [isTouched, setIsTouched] = useState(false)
  const [hasLocationLevel3, setHasLocationLevel3] = useState(false)
  const [message, setMessage] = useState<string>()
  const router = useRouter()
  const searchParams = useSearchParams()

  const onValuesChange = (_: any, values: any) => {
    setIsTouched(true)

    if (
      values.fullname !== undefined &&
      values.fullname.trim() !== "" &&
      values.province !== undefined &&
      values.province !== "" &&
      values?.locationLevel1 !== undefined &&
      values?.locationLevel1 !== "" &&
      values?.locationLevel2 !== undefined &&
      values?.locationLevel2 !== "" &&
      values?.detail !== undefined &&
      values?.detail.trim() !== "" &&
      values?.phone !== undefined &&
      values?.phone.trim() !== "" &&
      checkPhone(values?.phone, country)
    ) {
      if (country === "VN") {
        setIsDisable(false)
      } else if (country === "CN") {
        if (hasLocationLevel3) {
          if (values?.locationLevel3 !== undefined && values?.locationLevel3 !== "") setIsDisable(false)
        } else setIsDisable(false)
      } else {
        setIsDisable(true)
      }
    } else {
      setIsDisable(false)
    }
  }

  const showModal = () => {
    setIsModalOpen(true)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
  }

  useEffect(() => {
    formRef.setFieldsValue({
      fullname: detailAddress?.fullname,
      phone: detailAddress?.phone,
      defaultAddress: detailAddress?.defaultAddress,
    })
  }, [detailAddress, formRef])

  const handleUpdateAddress = (values: any) => {
    const data: any = { ...values }

    if (data.locationLevel3) data.location = data.locationLevel3
    else if (data.locationLevel2) data.location = data.locationLevel2
    else if (data.locationLevel1) data.location = data.locationLevel1

    delete data.province
    delete data.locationLevel1
    delete data.locationLevel2
    delete data.locationLevel3

    callUpdateAddress
      .mutateAsync({
        body: data,
      })
      .then((result: any) => {
        setIsDisable(true)
        setMessage("Chỉnh sửa thông tin địa chỉ thành công")
        if (result?.status === 200) {
          setTimeout(() => {
            if (searchParams.get("redirectBackUrl")) {
              const arrayHref = window.location.href?.split("?redirectBackUrl=")
              const textString = arrayHref[1]
              router.replace((textString as string) ?? `/address?tab=${country}`)
            } else {
              router.replace(`/address?tab=${country}`)
            }
          }, 500)
        }
      })
  }

  const handleDeleteAddress = () => {
    callDeleteAddress
      .mutateAsync({
        id: id,
      })
      .then((result: any) => {
        if (result?.status === 204) {
          setIsDisable(true)
          setIsDisableButtonDelete(true)
          setMessage("Xoá thông tin địa chỉ thành công")
          setTimeout(() => {
            if (searchParams.get("redirectBackUrl")) {
              const arrayHref = window.location.href?.split("?redirectBackUrl=")
              const textString = arrayHref[1]
              router.replace((textString as string) ?? `/address?tab=${country}`)
            } else {
              router.replace(`/address?tab=${country}`)
            }
            setIsModalOpen(false)
          }, 500)
        }
      })
  }

  if (props?.isLoading) return <Spin className={"mt-20"} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />

  return (
    <>
      <FormAddress form={formRef} onValuesChange={onValuesChange} onFinish={handleUpdateAddress} className={"mt-14 px-4"}>
        <FloatLabel label="Người nhận hàng" value={detailAddress?.fullname || formRef.getFieldValue("fullname")} className={"!mb-4"}>
          <Form.Item
            name="fullname"
            rules={[
              {
                required: true,
                message: "Không được để trống trường này.",
              },
            ]}
          >
            <InputTextAddress value={formRef.getFieldValue("fullname")} onChange={(e) => formRef.setFieldValue("fullname", e.target.value)} className={"rounded-xl !h-[44px]"} />
          </Form.Item>
        </FloatLabel>

        <SelectLocation
          formRef={formRef}
          location={{
            country: formRef.getFieldValue("country") ?? country,
            province: formRef.getFieldValue("province") ?? province,
            locationLevel1: formRef.getFieldValue("locationLevel1") ?? locationLevel1,
            locationLevel2: formRef.getFieldValue("locationLevel2") ?? locationLevel2,
            locationLevel3: formRef.getFieldValue("locationLevel3") ?? locationLevel3,
            detail: formRef.getFieldValue("detail") ?? detailAddress?.detail,
          }}
          checkLocationLevel3={setHasLocationLevel3}
        />

        <FloatLabel label="Số điện thoại" value={detailAddress?.phone || formRef.getFieldValue("phone")}>
          <Form.Item
            name="phone"
            className={"w-full"}
            rules={[
              {
                required: true,
                message: "Không được để trống trường này.",
              },
              () => ({
                validator(_, value) {
                  if (checkPhone(value, country)) {
                    return Promise.resolve()
                  } else if (value) {
                    return Promise.reject(new Error("Số điện thoại không đúng định dạng"))
                  }
                  return Promise.resolve()
                },
              }),
            ]}
          >
            <InputTextAddress
              value={formRef.getFieldValue("phone")}
              onChange={(e) => {
                formRef.setFieldValue("phone", e.target.value.replace(/[^\d]/g, ""))
              }}
              className={"rounded-xl !h-[44px]"}
              onKeyPress={(e: any) => {
                const regex = /^[0-9\b]+$/

                if (!regex.test(e.key)) {
                  e.preventDefault()
                }
              }}
            />
          </Form.Item>
        </FloatLabel>

        <Form.Item name="defaultAddress" valuePropName="checked" className={"w-full -mt-2"}>
          <Checkbox disabled={formRef.getFieldValue("defaultAddress")} className={"text-sm leading-5 text-[#1A1A1A]"}>
            Đặt làm địa chỉ mặc định
          </Checkbox>
        </Form.Item>

        {!detailAddress?.defaultAddress && props?.addressList?.length > 1 && (
          <Button onClick={showModal} className={`h-10 text-base leading-5 font-normal mt-6 !text-[#FF4559] !shadow-none`} block type="primary" variant={"delete"} size="large" title="Xoá địa chỉ" />
        )}
        {country === "VN" && (
          <div className="mt-3 text-xs rounded-md p-2 bg-[#FFF9EA] text-gray_900">
            <FontAwesomeIcon className="text-yellow_900 text-base mr-1" icon={faCircleInfo} />
            Đơn hàng giao đến địa chỉ ngoại thành HN, ngoại thành HCM và các tỉnh ngoài <span className="text-primary">không được hỗ trợ thu COD trên ¥150</span> do chính sách của đối tác vận chuyển.
            <Link href={"https://help.sabomall.com/quy-dinh-chinh-sach/chinh-sach-van-chuyen-noi-dia-viet-nam"} target="_blank" className="text-purple_100 text-xs block mt-1">
              Xem chính sách
            </Link>
          </div>
        )}
        <div className={"bg-white py-4 fixed bottom-0 w-[calc(100vw_-_32px)]"}>
          <Button
            htmlType="submit"
            disabled={isDisable || !isTouched || callUpdateAddress.isPending}
            className={`h-10 text-base leading-5 font-normal !shadow-none`}
            block
            type="primary"
            size="large"
            title="Xác nhận"
          />
        </div>
      </FormAddress>

      <ModalDeleteAddress
        title="Xoá địa chỉ"
        width={330}
        style={{ top: 250 }}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={() => (
          <Space className={"w-full grid grid-cols-2 gap-2"}>
            <ButtonDeleteAddress onClick={handleCancel} title={"Huỷ"} variant={"text"} className={"w-full bg-transparent border-none !h-[36px] shadow-none"} />
            <ButtonDeleteAddress disabled={isDisableButtonDelete || callDeleteAddress.isPending} onClick={handleDeleteAddress} title={"Xoá"} variant={"primary"} className={"w-full !h-[36px]"} />
          </Space>
        )}
      >
        <div className={"flex justify-center"}>
          <p className={"text-[#1A1A1A] text-[14px] leading-[22px]"}>Bạn có chắc chắn muốn xoá địa chỉ này?</p>
        </div>
      </ModalDeleteAddress>
      {message && <Message content={message} />}
    </>
  )
}
