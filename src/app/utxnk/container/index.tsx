"use client"

import { AddressSectionUtxnk } from "../sections/AddressSection"
import { FormDeclaration } from "../sections/FormDeclaration"
import { ListDeclaration } from "../sections/ListDeclaration"
import { ListItemsUtxnk } from "../sections/ListItems"
import { LoadingSectionUtxnk } from "../sections/LoadingSection"
import { SuccessUtxnk } from "../sections/SuccessSection"
import { SupplierJoin } from "../sections/SupplierJoin"
import { Form } from "antd"
import { compact, find, isEmpty } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import { faAngleLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { TitlePage } from "@/component/TitlePage"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useCreateUtxnkForm, useGetInfoItemUtxnk } from "@/hook/useUtxnk"
import { AddressView } from "@/type/Address"
import { IDataUtxnk, IFormDataUtxnk } from "@/type/Utxnk"

export const UtxnkContainer: React.FC = () => {
  const { setMessage } = useMessageNotification()
  const [formRefGeneral] = Form.useForm()
  const [address, setAddress] = useState<AddressView | null | undefined>(null)
  const callGetInfo = useGetInfoItemUtxnk()
  const searchParams = useSearchParams()
  const [dataItems, setDataItems] = useState<IDataUtxnk>({} as IDataUtxnk)
  const router = useRouter()
  const [isSetupDeclare, setIsSetupDeclare] = useState<boolean>(false)
  const [currentSetupData, setCurrentSetupData] = useState<IFormDataUtxnk>({} as IFormDataUtxnk)
  const [listFormDeclare, setListFormDeclare] = useState<any>([])
  const callCreateForm = useCreateUtxnkForm()
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [codeOrder, setCodeOrder] = useState<string>("")
  const [isHandleChange, setIsHandleChange] = useState<boolean>(false)

  useEffect(() => {
    if (searchParams.get("itemId")) {
      const listItemIds = searchParams.get("itemId")?.split(",")
      const dataRequest: any = !isEmpty(listItemIds)
        ? listItemIds?.map((item) => ({
            itemId: item,
            skus: searchParams.get(item) ? compact(searchParams.get(item)?.split(",")) : [],
          }))
        : []
      if (!isEmpty(dataRequest)) {
        callGetInfo.mutateAsync(dataRequest, {
          onSuccess(data: any) {
            if (!isEmpty(data?.data)) {
              setDataItems(data?.data)
              formRefGeneral.setFieldsValue({
                invoice: true,
                type: "enterprise",
              })
            }
          },
          onError: (errors: any) => {
            if (errors?.response?.data?.title === "weight_not_enough") {
              setMessage("Đơn ủy thác không đủ điều kiện cân nặng. Vui lòng kiểm tra lại")
            } else {
              setMessage("Thông tin sản phẩm không hợp lệ. Vui lòng kiểm tra lại")
            }
            setTimeout(() => {
              router.push(`/cart`)
            }, 2000)
          },
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [isSetupDeclare])

  const onCreateUtxnk = (values: any) => {
    if (!isEmpty(address) && !callCreateForm.isPending) {
      if (!isEmpty(listFormDeclare) && listFormDeclare?.length === dataItems?.form?.length) {
        const dataRequest = {
          addressId: address?.id || "",
          addressDisplay: `${address?.detail}, ${address?.location?.display || ""}`,
          products: !isEmpty(dataItems)
            ? dataItems?.mainData?.map((iMain) => ({
                itemId: iMain?.itemId,
                skuId: iMain?.skuId,
                productName: iMain?.productName,
                productImgs: iMain?.productImgs,
                quantity: iMain?.quantity,
                currency: iMain?.currency,
                price: iMain?.price,
                memberPrice: iMain?.memberPrice,
              }))
            : [],
          form: {
            address: values?.address,
            invoiceName: values?.invoiceName,
            invoiceDeputy: values?.invoiceDeputy,
            taxCode: values?.taxCode,
            email: values?.email,
            phone: values?.phone,
            note: values?.note,
            type: values?.type,
            invoice: values?.invoice || false,
            products: !isEmpty(listFormDeclare)
              ? listFormDeclare?.map((iPro: any) => ({
                  itemId: iPro?.itemId,
                  productName: iPro?.productName,
                  productImgs: !isEmpty(iPro?.productImgs) ? iPro?.productImgs?.map((item: any) => item?.imageUrl) : [],
                  quantity: find(dataItems?.form, { itemId: iPro?.itemId })?.quantity,
                  currency: find(dataItems?.form, { itemId: iPro?.itemId })?.currency,
                  price: find(dataItems?.form, { itemId: iPro?.itemId })?.price,
                  condition: iPro?.condition,
                  uses: iPro?.uses,
                  material: iPro?.material,
                  spec: iPro?.spec,
                  brand: iPro?.brand,
                  origin: iPro?.origin,
                  unit: iPro?.unit !== "Khác" ? iPro?.unit : iPro?.unit1,
                  note: iPro?.note,
                }))
              : [],
          },
        }
        callCreateForm.mutateAsync(dataRequest, {
          onSuccess: (data: any) => {
            setCodeOrder(data?.data?.code)
            setIsSuccess(true)
          },
          onError: (errors: any) => {
            if (errors?.response?.data?.title === "weight_not_enough") {
              setMessage("Đơn ủy thác không đủ điều kiện cân nặng. Vui lòng kiểm tra lại")
            } else {
              setMessage("Tạo yêu cầu báo giá lỗi")
            }
          },
        })
      } else {
        setMessage("Vui lòng hoàn thành đầy đủ đơn kê khai hàng hóa")
      }
    } else {
      setMessage("Vui lòng chọn địa chỉ vận chuyển")
    }
  }

  return (
    <div className="utxnk-page pb-[60px] h-screen relative">
      <TitlePage
        title={isSetupDeclare ? "Kê khai thông tin hàng hoá UTXNK" : "Yêu cầu báo giá"}
        leftIcon={
          <FontAwesomeIcon
            icon={faAngleLeft}
            className={"text-[19px] text-[#1A1A1A] font-light"}
            onClick={() => {
              if (isSetupDeclare) {
                setIsSetupDeclare(false)
              } else {
                router.push("/cart")
              }
            }}
          />
        }
      />
      {callGetInfo?.isPending ? (
        <LoadingSectionUtxnk />
      ) : (
        <Form
          onFinishFailed={() => {
            setMessage("Vui lòng hoàn thành đầy đủ đơn kê khai hàng hóa")
          }}
          onFinish={onCreateUtxnk}
          layout="vertical"
          form={formRefGeneral}
        >
          {!isSetupDeclare ? (
            <div className="relative mt-[48px] pb-20">
              <AddressSectionUtxnk
                draftOrders={[]}
                onChange={(x) => {
                  setAddress(x)
                }}
                typeCart="utxnk"
                initAddress={address || ({} as AddressView)}
                setIsHandleChange={setIsHandleChange}
                isHandleChange={isHandleChange}
              />
              <ListItemsUtxnk orderItems={dataItems?.mainData || []} />
              <SupplierJoin />
              <ListDeclaration orderItems={dataItems?.form || []} formRefGeneral={formRefGeneral} setCurrentSetupData={setCurrentSetupData} setIsSetupDeclare={setIsSetupDeclare} />
              <div className="fixed bottom-0 w-full bg-white p-4">
                <Button loading={callCreateForm.isPending} htmlType="submit" variant="primary" size="large" className="w-full" title={`Yêu cầu báo giá (${dataItems?.form?.length} sản phẩm)`} />
              </div>
            </div>
          ) : (
            <FormDeclaration
              dataItems={dataItems?.form || []}
              currentSetupData={currentSetupData}
              listFormDeclare={listFormDeclare}
              setListFormDeclare={setListFormDeclare}
              setIsSetupDeclare={setIsSetupDeclare}
            />
          )}
          <SuccessUtxnk isSuccess={isSuccess} codeOrder={codeOrder} />
        </Form>
      )}
    </div>
  )
}
