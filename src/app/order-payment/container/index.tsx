"use client"

import { reduce } from "lodash"
import { useSearchParams } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { useRecoilState } from "recoil"
import { LoadingSection } from "@app/order-payment/section/loadingSection"
import { OrderSection } from "@app/order-payment/section/OrderSection"
import { SummarySection } from "@app/order-payment/section/SummarySection"
import { Button } from "@component/DesignSystem/Basic"
import { PaymentMethods } from "@component/PaymentMethods"
// import { ModalConfirmOrder } from "@component/PaymentModal/ModalConfirmOrder"
import { ModalCreatePassCode } from "@component/PaymentModal/ModalCreatePassCode"
import { ModalDeposit } from "@component/PaymentModal/ModalDeposit"
import { ModalLackOfMoney } from "@component/PaymentModal/ModalLackOfMoney"
import { ModalSetupPassCode } from "@component/PaymentModal/ModalSetupPassCode"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { useCustomer } from "@hook/draft-order/useCustomer"
import { useGetDetailOrderM1, useGetDetailOrderNewM26, useQueryGetListOrderM26 } from "@hook/useOrder"
import { ICustomer } from "@type/Customer"
import { Profile } from "@type/Profile"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { PROCESS_DEPOSIT } from "@/public/payment"
import { currencyCartConfirm as currencyRecoil } from "@/recoil"

export const ContainerOrderPayment = ({ userLogged }: { userLogged: Profile | null }) => {
  const { setMessage } = useMessageNotification()
  const searchParams = useSearchParams()
  const ordersCode = searchParams.get("orders")?.split(",") || []
  const [totalPayment, setTotalPayment] = useState<number>(0)
  const [orderTotalValue, setOrderTotalValue] = useState<number>(0)
  const { data: ordersResponse, isLoading } = useQueryGetListOrderM26({ orderCodes: ordersCode }, !!ordersCode)
  const { data: orderResponseM1, isLoading: isLoadingOrderM1 } = useGetDetailOrderM1(ordersCode as any, !!ordersCode)
  const orders = ordersResponse?.data
  const orderDetailM1 = orderResponseM1?.data
  const { data: dataResponstM26 } = useGetDetailOrderNewM26(ordersCode[0], !!ordersCode[0])

  useEffect(() => {
    if (orderDetailM1?.status == "DELIVERING") {
      setMessage("Không thể tất toán, vui lòng kiểm tra lại")
    }
  }, [orderDetailM1, setMessage])

  const { formatOriginCurrency, convertOriginToTargetCurrency, rateValue } = useCurrency()
  const { customer, refetch: refetchPaymentMethod, isLoading: isLoadingPaymentMethod } = useCustomer()
  const [paymentMethod, setPaymentMethod] = useState("sabomall")

  const [currency] = useRecoilState(currencyRecoil)
  const currentCustomer = useMemo(() => customer?.find((e) => e.currency === currency), [customer, currency]) as ICustomer

  const lackOfMoney = useMemo(
    () => (currency === "VND" ? (currentCustomer?.balance ?? 0) / rateValue < (totalPayment ?? 0) : (currentCustomer?.balance ?? 0) < (totalPayment ?? 0)),
    [currentCustomer, totalPayment, rateValue, currency]
  )

  const isSettlement = useMemo(() => {
    return searchParams.get("status") === "settlement"
  }, [searchParams])

  useEffect(() => {
    if (isSettlement) {
      setTotalPayment(orderDetailM1?.totalUnpaid)
      setOrderTotalValue(orderDetailM1?.grandTotal)
    } else {
      const total = reduce(orders, (sum, order) => (sum += ((order.totalValue + order?.merchantShippingCost ?? 0) / 100) * (order?.depositOnDemand ?? 100)), 0)
      const orderTotal = reduce(orders, (sum, order) => (sum += order.totalValue + order?.merchantShippingCost), 0)
      setTotalPayment(dataResponstM26?.data?.totalPaymentThisTime ?? total)
      setOrderTotalValue(dataResponstM26?.data?.totalInventoryValue ?? orderTotal)
    }
  }, [dataResponstM26, isSettlement, searchParams, orders, orderDetailM1])

  const [showModalSetUpPassCode, setShowModalSetUpPassCode] = useState(false)
  const [showModalDeposit, setShowModalDeposit] = useState(false)
  const [showModalLackOrMoney, setShowModalLakeOrMoney] = useState(false)
  const [showProcessDeposit, setShowProcessDeposit] = useState(false)
  // const [showModalConfirmCreateOrder, setShowModalConfirmCreateOrder] = useState(false)
  const [showModalNewPassCode, setShowModalNewPassCode] = useState(false)

  if (showProcessDeposit) {
    return (
      <div className="h-screen bg-white flex flex-col  items-center px-4">
        <img alt={""} src={PROCESS_DEPOSIT} className="w-[200px] h-[124px] mt-[100px]" />
        <div className=" font-bold text-2xl text-primary capitalize mt-8 mb-4">Đang xử lý giao dịch</div>
        <div className="text-center text-xs text-gray_900 leading-5">
          Giao dịch đang được xử lý. Bạn vui lòng chờ trong ít phút và cập nhật lại số dư. Trong trường hợp số dư không thay đổi quý khách vui lòng liên hệ{" "}
          <span className=" text-purple_100">Zalo: 02473099969</span>
        </div>
        <Button onClick={() => setShowProcessDeposit(false)} className="w-full mt-[56px] h-[38px]" title="Xác nhận" />
      </div>
    )
  }

  return (
    <>
      <div className={`min-h-screen bg-gray_50 ${isLoading ? "pt-1" : "pt-[40px]"}  pb-[80px]`}>
        <TitlePage
          className={"bg-white"}
          title={ordersCode?.length > 1 ? `${isSettlement ? "Tất toán" : "Thanh toán"} (${ordersCode?.length} đơn hàng)` : `${isSettlement ? "Tất toán" : "Thanh toán"}`}
          leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-gray_900 font-light"} onClick={() => window.history.back()} />}
        />

        {isLoading || isLoadingOrderM1 ? (
          <LoadingSection />
        ) : (
          <div className={"flex flex-col gap-2"}>
            {isSettlement && <OrderSection order={orderDetailM1} formatOriginCurrency={formatOriginCurrency} convertOriginToTargetCurrency={convertOriginToTargetCurrency} />}
            {ordersResponse?.data?.map((order: any, i: number) => (
              <OrderSection
                totalInventoryValue={orderTotalValue}
                totalPaymentThisTime={totalPayment}
                key={i}
                order={order}
                className={`${i === 0 ? "mt-2" : ""}`}
                formatOriginCurrency={formatOriginCurrency}
                convertOriginToTargetCurrency={convertOriginToTargetCurrency}
              />
            ))}

            <div className={"-mt-2"}>
              <PaymentMethods
                handleShowModalDeposit={() => setShowModalDeposit(true)}
                paymentMethod={paymentMethod}
                onChangePaymentMethod={(paymentMethod) => setPaymentMethod(paymentMethod)}
                refetch={() => refetchPaymentMethod()}
                lackOfMoney={lackOfMoney}
                loading={isLoadingPaymentMethod}
                customer={customer}
              />
            </div>

            <SummarySection formatOriginCurrency={formatOriginCurrency} convertOriginToTargetCurrency={convertOriginToTargetCurrency} totalPayment={totalPayment} orderTotalValue={orderTotalValue} />
          </div>
        )}
      </div>

      {!isLoading && (
        <div className={"w-screen h-[72px] bg-white fixed p-4 bottom-0 border-[1px] border-l-0 border-r-0 border-solid border-neutral_300"}>
          <Button
            onClick={() => {
              if (paymentMethod == "sabomall") {
                if (currentCustomer?.walletPasscodeStatus === "UNINITIALIZED") {
                  setShowModalSetUpPassCode(true)
                } else {
                  if (!lackOfMoney) {
                    if (isSettlement) {
                      return window.location.replace(`/cart-payment?orderCodes=${ordersCode?.join(",")}&paymentMethod=${paymentMethod}&status=settlement`)
                    }
                    return window.location.replace(`/cart-payment?orderCodes=${ordersCode?.join(",")}&paymentMethod=${paymentMethod}`)
                  } else {
                    setShowModalLakeOrMoney(true)
                  }
                }
              } else {
                if (isSettlement) {
                  return window.location.replace(`/cart-payment?orderCodes=${ordersCode?.join(",")}&paymentMethod=${paymentMethod}&status=settlement`)
                }
                return window.location.replace(`/cart-payment?orderCodes=${ordersCode?.join(",")}&paymentMethod=${paymentMethod}`)
              }
            }}
            className="text-sm text-white rounded-lg w-full h-[38px]"
            title={`${isSettlement ? "Tất toán" : "Thanh toán"} (${
              currency === "VND" ? convertOriginToTargetCurrency(totalPayment)?.formattedAmount : formatOriginCurrency(totalPayment)?.formattedAmount
            })`}
            disabled={orderDetailM1?.status == "DELIVERING"}
          />
        </div>
      )}

      {showModalDeposit && (
        <ModalDeposit
          userLogged={userLogged}
          refetch={() => {
            refetchPaymentMethod()
            setShowProcessDeposit(true)
          }}
          totalAmount={Math.round((totalPayment ?? 0) * rateValue - (currentCustomer?.balance ?? 0))}
          onClose={() => setShowModalDeposit(false)}
        />
      )}
      {showModalSetUpPassCode && <ModalSetupPassCode onClose={() => setShowModalSetUpPassCode(false)} isOpen={showModalSetUpPassCode} onCreatePassCode={() => setShowModalNewPassCode(true)} />}
      {showModalNewPassCode && <ModalCreatePassCode onClose={() => setShowModalNewPassCode(false)} />}
      {showModalLackOrMoney && <ModalLackOfMoney onClose={() => setShowModalLakeOrMoney(false)} onDeposit={() => setShowModalDeposit(true)} />}
      {/* {showModalConfirmCreateOrder && (
        <ModalConfirmOrder
          onClose={() => setShowModalConfirmCreateOrder(false)}
          onSubmit={() => {
            if (isSettlement) {
              return window.location.replace(`/cart-payment?orderCodes=${ordersCode?.join(",")}&paymentMethod=${paymentMethod}&status=settlement`)
            }
            return window.location.replace(`/cart-payment?orderCodes=${ordersCode?.join(",")}&paymentMethod=${paymentMethod}`)
          }}
        />
      )} */}
    </>
  )
}
