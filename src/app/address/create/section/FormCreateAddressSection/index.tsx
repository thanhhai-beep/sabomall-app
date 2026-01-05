"use client"

import { Checkbox, Form, Spin } from "antd"
import { isEmpty } from "lodash"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import { useRecoilState } from "recoil"
import { FormAddress, InputTextAddress } from "@app/address/create/section/FormCreateAddressSection/style"
import { Button } from "@component/DesignSystem/Basic"
import { FloatLabel } from "@component/DesignSystem/Basic/FloatLabel"
import { Message } from "@component/DesignSystem/Basic/Message"
import { SelectLocation } from "@component/SelectLocation"
import { faCircleInfo } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCreateAddress } from "@hook/useAddress"
import { checkPhone } from "@util/Common"
import { useCreateDraftOrder } from "@/hook/draft-order/useDraftOrderList"
import { cartState } from "@/recoil/cartState"

export const FormCreateAddressSection = () => {
  const [formRef] = Form.useForm()
  const callCreateAddress = useCreateAddress()
  const [isDisable, setIsDisable] = useState(true)
  const [hasLocationLevel3, setHasLocationLevel3] = useState(false)
  const [message, setMessage] = useState<string>()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [cartValue, setCartState] = useRecoilState(cartState)

  useEffect(() => {
    if (searchParams.get("initialize")) {
      formRef.setFieldValue("defaultAddress", true)
    }
  }, [formRef, searchParams])

  const onValuesChange = (_: any, values: any) => {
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
      checkPhone(values?.phone, searchParams.get("country") || values?.country)
    ) {
      if (searchParams.get("country") === "VN" || values?.country === "VN") {
        setIsDisable(false)
      } else if (searchParams.get("country") === "CN" || values?.country === "CN") {
        if (hasLocationLevel3) {
          if (values?.locationLevel3 !== undefined && values?.locationLevel3 !== "") setIsDisable(false)
        } else setIsDisable(false)
      } else {
        setIsDisable(true)
      }
    } else {
      setIsDisable(true)
    }
  }

  const mutation = useCreateDraftOrder((response: any) => {
    if (!isEmpty(response?.data)) {
      setCartState(null)
      router.push(`/cart-confirm?drafts=${response?.data?.orderViews.map((e: any) => e.code).toString()}`)
    } else {
      setMessage("Sản phẩm không tồn tại, vui lòng thử lại sau")
    }
  })

  const handleCreateAddress = (values: any) => {
    const data: any = { ...values }

    if (data.locationLevel3) data.location = data.locationLevel3
    else if (data.locationLevel2) data.location = data.locationLevel2
    else if (data.locationLevel1) data.location = data.locationLevel1

    delete data.province
    delete data.locationLevel1
    delete data.locationLevel2
    delete data.locationLevel3

    callCreateAddress
      .mutateAsync({
        body: data,
      })
      .then((result: any) => {
        if (result?.status === 200) {
          setIsDisable(true)
          setMessage("Tạo thông tin địa chỉ thành công")
          if (!isEmpty(cartValue)) {
            mutation.mutate({
              ...cartValue,
              addressId: result?.data?.id,
            })
          } else {
            setTimeout(() => {
              if (searchParams.get("redirectBackUrl")) {
                const arrayHref = window.location.href?.split("?redirectBackUrl=")
                const textString = arrayHref[1]
                if (searchParams.get("country")) {
                  router.push((textString as string) ?? `/address?tab=${searchParams.get("country")}`)
                } else {
                  router.push(`${searchParams.get("redirectBackUrl")}`)
                }
              } else {
                window.location.href = `/address?tab=${searchParams.get("country") || formRef.getFieldValue("country") || "VN"}`
              }
            }, 1000)
          }
        }
      })
  }

  return (
    <Spin spinning={callCreateAddress.isPending} wrapperClassName={callCreateAddress.isPending ? "overflow-hidden" : ""}>
      <FormAddress form={formRef} onValuesChange={onValuesChange} onFinish={handleCreateAddress} className={"mt-14 px-4 mb-[80px]"}>
        <Form.Item noStyle shouldUpdate={(pre, next) => pre.fullname !== next.fullname}>
          {() => (
            <FloatLabel label="Người nhận hàng" value={formRef.getFieldValue("fullname")} className={"!mb-4"}>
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
          )}
        </Form.Item>

        <SelectLocation
          formRef={formRef}
          location={{
            ...(searchParams.get("country") && { country: ["VN", "CN"].includes(searchParams.get("country") as string) ? (searchParams.get("country") as string) : undefined }),
            ...(formRef.getFieldValue("country") && { country: formRef.getFieldValue("country") }),
            ...(formRef.getFieldValue("province") && { province: formRef.getFieldValue("province") }),
            ...(formRef.getFieldValue("locationLevel1") && { locationLevel1: formRef.getFieldValue("locationLevel1") }),
            ...(formRef.getFieldValue("locationLevel2") && { locationLevel2: formRef.getFieldValue("locationLevel2") }),
            ...(formRef.getFieldValue("locationLevel3") && { locationLevel3: formRef.getFieldValue("locationLevel3") }),
            ...(formRef.getFieldValue("detail") && { detail: formRef.getFieldValue("detail") }),
          }}
          displayLocation={{ country: !searchParams.get("country") || !["VN", "CN"].includes(searchParams.get("country") as string) }}
          checkLocationLevel3={setHasLocationLevel3}
        />

        <Form.Item noStyle shouldUpdate={(pre, next) => pre.phone !== next.phone || pre.country !== next.country}>
          {() => (
            <FloatLabel label="Số điện thoại" value={formRef.getFieldValue("phone")}>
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
                      if (checkPhone(value, (searchParams.get("country") as string) || formRef.getFieldValue("country"))) {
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
          )}
        </Form.Item>

        <Form.Item name="defaultAddress" valuePropName="checked" className={"w-full -mt-2"}>
          <Checkbox disabled={searchParams.get("initialize") === "new"} className={"text-sm leading-5 text-[#1A1A1A]"}>
            Đặt làm địa chỉ mặc định
          </Checkbox>
        </Form.Item>
        {searchParams.get("country") === "VN" && (
          <div className="mt-3 text-xs rounded-md p-2 bg-[#FFF9EA] text-gray_900">
            <FontAwesomeIcon className="text-yellow_900 text-base mr-1" icon={faCircleInfo} />
            Đơn hàng giao đến địa chỉ ngoại thành HN, ngoại thành HCM và các tỉnh ngoài <span className="text-primary">không được hỗ trợ thu COD trên ¥150</span> do chính sách của đối tác vận chuyển.
            <Link href={"https://help.sabomall.com/quy-dinh-chinh-sach/chinh-sach-van-chuyen-noi-dia-viet-nam"} target="_blank" className="text-purple_100 text-xs block mt-1">
              Xem chính sách
            </Link>
          </div>
        )}
        <div className={"bg-white py-4 fixed bottom-0 w-[calc(100vw_-_32px)]"}>
          <Button htmlType="submit" disabled={isDisable || callCreateAddress.isPending} className={`h-10 text-base leading-5 font-normal`} block type="primary" size="large" title="Lưu địa chỉ" />
        </div>
      </FormAddress>
      {message && <Message content={message} />}
    </Spin>
  )
}
