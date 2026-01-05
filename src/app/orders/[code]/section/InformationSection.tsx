import { AmountSession } from "./AmountSession"
import { BasicInfoSection } from "./BasicInfoSection"
import { BottomSession } from "./BottomSession"
import { DrawConfirmRebuy } from "./ModalSection/DrawCofirmRebuy"
import { NoteSection } from "./NoteSection"
import { ProductSection } from "./ProductSection"
import { ServicesSection } from "./ServicesSection"
import { TotalAmountSession } from "./TotalAmountSession"
import TotalRefundSection from "./TotalRefundSection"
import { Alert } from "antd"
import dayjs from "dayjs"
import { find, first, isEmpty, map } from "lodash"
import { useRouter } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { CashbackSection } from "@app/cart-confirm/section/CashbackSection"
import { faClock } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { useCurrency } from "@/hook/currency"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useReBuyCart } from "@/hook/useOrder"
import { useTranslateMutation } from "@/hook/useTranslate"

interface Props {
  address: any
  orderDetail: any
  status: string
  totalRefund: number
  orderCode: string
}

export const InformationSection: React.FC<Props> = ({ address, orderDetail, status, totalRefund, orderCode }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const callReBuy = useReBuyCart()
  const { mutate: onTranslate, data: dataSupplier } = useTranslateMutation()
  const router = useRouter()
  const { setMessage } = useMessageNotification()
  const [isConfirmRebuy, setIsConfirmRebuy] = useState<boolean>(false)
  const [dataResponseRebuy, setDataResponseRebuy] = useState<any>({})

  const expirationDate = useMemo(() => {
    return dayjs(orderDetail?.orderViews?.[0]?.createdAt)
      .startOf("day")
      .add(4, "day")
      .format("DD/MM/YYYY")
  }, [orderDetail])

  useEffect(() => {
    if (orderDetail?.orderViews) {
      const suppliers = map(orderDetail?.orderViews, (item) => ({
        supplier: item.supplier || "",
        supplierId: item.supplierId || "",
      }))
      onTranslate({ data: suppliers })
    }
  }, [onTranslate, orderDetail])

  const newOrderDetail: any = map(orderDetail?.orderViews, (order) => ({
    ...order,
    supplierTranslated: find(dataSupplier, (s) => s.supplier === order?.supplier)?.translated,
  }))

  const renderError = (data: string) => {
    switch (data) {
      case "out_of_stock":
        return "Sản phẩm đã hết hàng, vui lòng kiểm tra lại"
      case "too_manny_sku_in_cart":
        return "Giỏ hàng của bạn đã đạt đến giới hạn tối đa là 200 sản phẩm"
      case "invalid_quantity":
        return "Số lượng sản phẩm không hợp lệ"
      default:
        return "Thêm vào giỏ hàng thất bại, vui lòng thử lại"
    }
  }

  const handleReBuyOrder = () => {
    const firstOrder: any = first(orderDetail?.orderViews) || {}
    // @ts-ignore: Add google analytics
    window["gtag"]("event", "add_to_cart", {
      platform: "mobile_web",
      data: firstOrder?.code,
    })
    callReBuy.mutateAsync(
      {
        code: firstOrder?.code,
        data: {
          force: false,
        },
      },
      {
        onSuccess: (result: any) => {
          if (isEmpty(result?.data?.failList)) {
            const listSuccessSkus: any = []
            result?.data?.successList?.forEach((item: any) => {
              item?.skus?.forEach((iSku: any) => listSuccessSkus.push(iSku?.skuId))
            })
            setMessage("Thêm vào giỏ hàng thành công")
            router.push(`/cart?isRebuy=true&listSkus=${listSuccessSkus}`)
          } else {
            setIsConfirmRebuy(true)
            setDataResponseRebuy(result?.data)
          }
        },
        onError: (error: any) => {
          setMessage(renderError(error?.response?.data?.title))
        },
      }
    )
  }

  return (
    <div className={"mb-[120px] "}>
      {["NEW"].includes(status || "") && (
        <Alert
          message={
            <>
              Đơn hàng sẽ tự động huỷ vào <span className={"text-primary"}>0h</span> ngày <span className={"text-primary"}>{expirationDate}</span> nếu không thanh toán
            </>
          }
          icon={<FontAwesomeIcon icon={faClock} className={"text-base"} />}
          showIcon={true}
          className={"rounded-none text-xs px-2 py-3"}
          type="warning"
        />
      )}
      <div className="flex flex-col gap-4">
        {newOrderDetail?.map((order: any, index: number) => {
          return (
            <div key={index}>
              <BasicInfoSection address={address} status={status} orderDetail={order} />
              <div className="flex flex-col gap-2 my-2">
                {status !== "CANCELED" && <ServicesSection address={address} orderDetail={order} />}
                {((status !== "CANCELED" && !isEmpty(order?.remark)) || status === "NEW") && <NoteSection orderDetail={order} />}
              </div>
              <ProductSection order={order} orderItems={order?.orderItems} status={status} formatOriginCurrency={formatOriginCurrency} convertOriginToTargetCurrency={convertOriginToTargetCurrency} />
              {/* <SummarySection status={status} orderDetail={order} formatOriginCurrency={formatOriginCurrency} convertOriginToTargetCurrency={convertOriginToTargetCurrency} orderItems={orderItems} /> */}
              <AmountSession order={order} />
              <CashbackSection order={order} />
              {totalRefund > 0 && <TotalRefundSection totalRefund={totalRefund} />}
            </div>
          )
        })}
      </div>
      <TotalAmountSession orders={orderDetail} />

      {status !== "CANCELED" && <BottomSession orders={orderDetail} />}
      {status !== "NEW" && (
        <div id="footerDetail" className={"border-t-[1px] border-neutral_300 border-solid fixed bottom-0 w-screen shadow-[0_-1px_6px_rgba(16,24,40,0.10)]"}>
          <div className={"bg-white p-4  border-t-[1px] border-[#EBEBEB] border-solid  w-screen"}>
            <Button
              onClick={(e) => {
                e.stopPropagation()
                handleReBuyOrder()
              }}
              variant="rebuy"
              title="Mua lại"
              autoFocus={false}
              loading={callReBuy.isPending}
              size="large"
            />
          </div>
        </div>
      )}
      <DrawConfirmRebuy
        isOpen={isConfirmRebuy}
        closeDrawer={() => {
          setDataResponseRebuy([])
          setIsConfirmRebuy(false)
        }}
        codeOrder={orderCode}
        failList={dataResponseRebuy?.failList}
        successList={dataResponseRebuy?.successList}
      />
    </div>
  )
}
