"use client"

import { Spin, Tour, TourProps } from "antd"
import classNames from "classnames"
import { isArray } from "lodash"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { PROCESS_DEPOSIT } from "public/payment"
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { useRecoilState } from "recoil"
import { AddressSection } from "@app/cart-confirm/no-ssr/AddressSection"
import { BottomSection } from "@app/cart-confirm/section/BottomSection"
import { FinancialSection } from "@app/cart-confirm/section/FinancialSection"
import { Orders } from "@app/cart-confirm/section/OrderSection"
import { Header } from "@component/Header"
import { PaymentMethods } from "@component/PaymentMethods"
import { ModalCreatePassCode } from "@component/PaymentModal/ModalCreatePassCode"
// import { ModalDepositOnePay } from "@component/PaymentModal/ModalDepositOnePay"
import { ModalLackOfMoney } from "@component/PaymentModal/ModalLackOfMoney"
import { ModalSetupPassCode } from "@component/PaymentModal/ModalSetupPassCode"
import { faMemoCircleCheck } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useDraftOrderList } from "@hook/draft-order/useDraftOrderList"
import { ICustomer } from "@type/Customer"
import { Profile } from "@type/Profile"
import { localStore } from "@util/LocalStore"
import { Button } from "@/component/DesignSystem/Basic"
import { ModalDeposit } from "@/component/PaymentModal/ModalDeposit"
import { useCurrency } from "@/hook/currency"
import { useCustomer } from "@/hook/draft-order/useCustomer"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { currencyCartConfirm as currencyRecoil } from "@/recoil"
import { AddressView } from "@/type/Address"
import { findLocationWithLevel } from "@/util/Common"

export const CartConfirmContainer = ({ userLogged }: { userLogged: Profile | null }) => {
  const searchParams = useSearchParams()
  const { orders, updateOrder, loadingUpdate, tenant, totalPayment, loadingCreateOrder, createOrder, paymentMethod, setPaymentMethod, isLoading } = useDraftOrderList({
    orderCodes: searchParams.get("drafts"),
  })
  const [address, setAddress] = useState<AddressView | null | undefined>()
  const { customer, refetch: refetchPaymentMethod, isLoading: isLoadingPaymentMethod } = useCustomer()
  const [showModalSetUpPassCode, setShowModalSetUpPassCode] = useState(false)
  const [showModalNewPassCode, setShowModalNewPassCode] = useState(false)
  const [showModalDeposit, setShowModalDeposit] = useState(false)
  const [showModalLackOrMoney, setShowModalLakeOrMoney] = useState(false)
  const [showProcessDeposit, setShowProcessDeposit] = useState(false)
  const [currency] = useRecoilState(currencyRecoil)
  const currentCustomer = useMemo(() => customer?.find((e) => e.currency === currency), [customer, currency]) as ICustomer
  const countryCode = findLocationWithLevel(address?.location, "parent", "COUNTRY")
  const { rateValue } = useCurrency()
  const lackOfMoney = useMemo(
    () => (currency === "VND" ? (currentCustomer?.balance ?? 0) / rateValue < (totalPayment ?? 0) : (currentCustomer?.balance ?? 0) < (totalPayment ?? 0)),
    [currentCustomer, totalPayment, rateValue, currency]
  )
  const [openTutorial, setOpenTutorial] = useState<boolean>(false)
  const { setMessage } = useMessageNotification()
  const router = useRouter()

  useEffect(() => {
    setTimeout(() => {
      setOpenTutorial(!!orders && !localStore.getJson("hideTutorial"))
    }, 1000)
  }, [orders])

  useLayoutEffect(() => {
    if (searchParams.get("couponApply")) {
      setTimeout(() => {
        setMessage("Áp dụng mã giảm giá thành công")
        router.push(`/cart-confirm?drafts=${searchParams.get("drafts")}`)
      }, 2500)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const refStep1 = useRef(null)
  const refStep2 = useRef(null)
  const refStep3 = useRef(null)
  const refStep4 = useRef(null)
  const refStep5 = useRef(null)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tutorialSteps: TourProps["steps"] = [
    {
      title: <span className={"text-sm"}>Dịch vụ vận chuyển</span>,
      description: (
        <div>
          <div>Bạn có thể tự chọn 1 đơn vị vận chuyển cho đơn hàng hoặc sử dụng các đối tác do SaboMall chỉ định.</div>

          <div className={"bg-gray_50 p-1 rounded text-center mt-2 absolute bottom-2 right-2  left-2"}>
            Tôi đã quen với nội dung này nên không cần hướng dẫn.{" "}
            <span
              onClick={() => {
                localStore.setJson("hideTutorial", true)
                setOpenTutorial(false)
              }}
              className={"underline cursor-pointer font-medium"}
            >
              Bỏ qua
            </span>
          </div>
        </div>
      ),
      className: "w-[320px] [&>*_.ant-tour-inner]:p-2 [&>*_.ant-tour-inner]:relative",
      nextButtonProps: { children: "Tiếp theo", className: "h-8 border-none px-4 mt-2 rounded-lg mb-12" },

      target: () => refStep1.current,
    },
    {
      title: <span className={"text-sm"}>Tiền vốn hàng hoá</span>,
      description: (
        <div>
          <div>Tiền vốn do NCC thu bao gồm tiền hàng và phí vận chuyển nội địa TQ. Bạn cần thanh toán trước số tiền này khi tạo đơn hoặc sử dụng dịch vụ trả trước 1 phần tiền hàng của SaboMall.</div>

          <div className={"bg-gray_50 p-1 rounded text-center mt-2 absolute bottom-2 right-2  left-2"}>
            Tôi đã quen với nội dung này nên không cần hướng dẫn.{" "}
            <span
              onClick={() => {
                localStore.setJson("hideTutorial", true)
                setOpenTutorial(false)
              }}
              className={"underline cursor-pointer font-medium"}
            >
              Bỏ qua
            </span>
          </div>
        </div>
      ),
      className: "w-[320px] [&>*_.ant-tour-inner]:p-2 [&>*_.ant-tour-inner]:relative",
      prevButtonProps: { children: "Trước đó", className: "h-8 px-4 mt-2 rounded-lg" },
      nextButtonProps: { children: "Tiếp theo", className: "h-8 border-none px-4 mt-2 rounded-lg mb-12" },

      target: () => refStep2.current,
    },
    {
      title: <span className={"text-sm"}>Phí nhập hàng dự kiến</span>,
      description: (
        <div>
          <div>
            Phí nhập hàng dự kiến tính toán dựa trên ước lượng cân nặng sản phẩm của SaboMall. Một số trường hợp dữ liệu ước lượng có sai khác so với cân nặng thực tế, bạn có thể biết phí cuối cùng
            khi đơn hàng được vận chuyển về đến kho Việt Nam.
          </div>

          <div className={"text-green_900 mt-6"}>Bạn sẽ chỉ phải trả khoản phí này khi nhận hàng.</div>

          <div className={"bg-gray_50 p-1 rounded text-center mt-2 absolute bottom-2 right-2  left-2"}>
            Tôi đã quen với nội dung này nên không cần hướng dẫn.{" "}
            <span
              onClick={() => {
                localStore.setJson("hideTutorial", true)
                setOpenTutorial(false)
              }}
              className={"underline cursor-pointer font-medium"}
            >
              Bỏ qua
            </span>
          </div>
        </div>
      ),
      className: "w-[320px] [&>*_.ant-tour-inner]:p-2 [&>*_.ant-tour-inner]:relative",
      prevButtonProps: { children: "Trước đó", className: "h-8 px-4 mt-2 rounded-lg" },
      nextButtonProps: { children: "Tiếp theo", className: "h-8 border-none px-4 mt-2 rounded-lg mb-12" },

      target: () => refStep3.current,
    },
    {
      title: <span className={"text-sm"}>Dịch vụ thanh toán trước 50% tiền vốn</span>,
      description: (
        <div>
          <div>
            Bạn chỉ cần thanh toán trước <span className={"text-primary"}>50%</span> tiền vốn, bạn cần thanh toán nốt số tiền vốn còn lại cùng với các khoản phí khi nhận hàng
          </div>

          <div className={"bg-gray_50 p-1 rounded text-center mt-2 absolute bottom-2 right-2  left-2"}>
            Tôi đã quen với nội dung này nên không cần hướng dẫn.{" "}
            <span
              onClick={() => {
                localStore.setJson("hideTutorial", true)
                setOpenTutorial(false)
              }}
              className={"underline cursor-pointer font-medium"}
            >
              Bỏ qua
            </span>
          </div>
        </div>
      ),
      className: "w-[320px] [&>*_.ant-tour-inner]:p-2 [&>*_.ant-tour-inner]:relative",
      prevButtonProps: { children: "Trước đó", className: "h-8 px-4 mt-2 rounded-lg" },
      nextButtonProps: { children: "Tiếp theo", className: "h-8 border-none px-4 mt-2 rounded-lg mb-12" },

      target: () => refStep4.current,
    },
    {
      title: <span className={"text-sm"}>Tổng giảm giá, ưu đãi SaboMall dành cho bạn</span>,
      placement: "bottom",
      description: (
        <div>
          <div>Tổng số tiền bạn đã tiết kiệm được nhờ ưu đãi tiền vốn cho hội viên SaboMall; Ưu đãi phí nhập hàng dành cho hội viên SaboMall, Các khoản giảm giá khác từ voucher của SaboMall.</div>
        </div>
      ),
      className: "w-[320px] [&>*_.ant-tour-inner]:p-2 [&>*_.ant-tour-inner]:relative",
      prevButtonProps: { children: "Trước đó", className: "h-8 px-4 mt-2 rounded-lg" },
      nextButtonProps: { children: "Tôi đã hiểu", className: "h-8 border-none px-4 mt-2 rounded-lg mb-12", onClick: () => localStore.setJson("hideTutorial", true) },
      target: () => refStep5.current,
    },
  ]

  const tutorialStepRepair = useMemo(() => {
    if (orders?.orderViews[0].services.includes("domestic_shipping")) {
      tutorialSteps.splice(3, 1)
    }
    return tutorialSteps
  }, [orders, tutorialSteps])

  useEffect(() => {
    openTutorial ? document.body.style.setProperty("overflow", "hidden") : document.body.style.removeProperty("overflow")
  }, [openTutorial])

  if (showProcessDeposit) {
    return (
      <div className="h-screen bg-white flex flex-col  items-center px-4">
        <img src={PROCESS_DEPOSIT} className="w-[200px] h-[124px] mt-[100px]" alt="" />
        <div className=" font-bold text-2xl text-primary capitalize mt-8 mb-4">Đang xử lý giao dịch</div>
        <div className="text-center text-xs text-gray_900 leading-5">
          Giao dịch đang được xử lý. Bạn vui lòng chờ trong ít phút và cập nhật lại số dư. Trong trường hợp số dư không thay đổi quý khách vui lòng liên hệ{" "}
          <span className=" text-purple_100">Zalo: 02473099969</span>
        </div>
        <Button onClick={() => setShowProcessDeposit(false)} className="w-full mt-[56px] h-[38px]" title="Xác nhận" />
      </div>
    )
  }

  const rendeBranner = () => {
    return (
      <div className="px-6 py-[14px] flex justify-between items-center bg-[#FFF9EA]">
        <div>
          <div className="text-xs font-black text-gray_900 uppercase">MIỄN PHÍ dÙNG THỬ</div>
          <div className="text-xs text-gray_700 mt-1">Trở thành hội viên của SaboMall</div>
        </div>
        <img src={"/vip_mode.png"} className="w-24" alt="" />
      </div>
    )
  }

  return (
    <Spin wrapperClassName={loadingUpdate || orders?.orderViews.length == 0 ? "overflow-hidden" : ""} spinning={loadingUpdate || isLoading || orders?.orderViews.length == 0}>
      <div className={classNames("h-screen bg-gray-50 relative pt-[50px]")}>
        <div>
          <Header title="Xác thực đơn hàng" onBack={() => router.push("/cart")} />
          {isArray(orders?.orderViews) && orders?.orderViews.length > 0 && (
            <>
              {rendeBranner()}
              <AddressSection
                refStep1={refStep1}
                draftOrders={orders?.orderViews || []}
                onChange={(x) => {
                  setAddress(x)
                  if (x && Number(x.id) !== Number(orders?.orderViews[0].addressId) && !loadingUpdate) {
                    updateOrder({ address: x, type: "transport" })
                  }
                }}
                typeCart=""
              />
              <Orders
                refStep2={refStep2}
                refStep3={refStep3}
                disabledService={countryCode == "CN"}
                tenantConfig={tenant!}
                updateOrder={(data: any) => updateOrder({ ...data })}
                orders={orders || []}
              />
              <PaymentMethods
                paymentMethod={paymentMethod}
                handleShowModalDeposit={() => setShowModalDeposit(true)}
                // onShowModalDeposit={() => setShowModalDeposit(true)}
                onChangePaymentMethod={(paymentMethod) => setPaymentMethod(paymentMethod)}
                refetch={() => refetchPaymentMethod()}
                lackOfMoney={lackOfMoney}
                loading={isLoadingPaymentMethod}
                customer={customer}
              />
              <FinancialSection orders={orders} refStep5={refStep5} />
              <div className="p-2 mt-2 text-xs text-gray_900 bg-white flex gap-1">
                <FontAwesomeIcon className="text-primary text-sm" icon={faMemoCircleCheck} />
                <div>
                  <div>Bằng việc đặt hàng, bạn đồng ý rằng đơn hàng được uỷ thác, vận chuyển thông qua 1688 Global và đồng ý với điều khoản dịch vụ của 1688 Global và SaboMall</div>
                  <Link href="https://help.sabomall.com/dieu-khoan-giao-dich-qua-sabomall" target="_blank" className="text-purple_100 text-xs">
                    Điều khoản SaboMall
                  </Link>
                </div>
              </div>

              <div className="p-2 bg-[#377dbd1a] mt-2 flex items-center gap-2">
                <img src="/like_money.png" alt="" className="w-8" />
                <div className="text-xs text-gray_900">
                  Tất cả đơn hàng sẽ được thương lượng để có giá tốt nhất bởi các đối tác hàng đầu của SaboMall <span className="underline text-teal_900">Xem chính sách Giới thiệu đối tác</span>
                </div>
              </div>
              <div className="h-[140px]" />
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
              <BottomSection
                refStep4={refStep4}
                updateOrder={({ depositOnDemand, type }) => updateOrder({ depositOnDemand, type })}
                onSubmit={() => {
                  if (paymentMethod == "sabomall") {
                    if (currentCustomer?.walletPasscodeStatus === "UNINITIALIZED") {
                      setShowModalSetUpPassCode(true)
                    } else {
                      if (!lackOfMoney) {
                        createOrder()
                      } else {
                        setShowModalLakeOrMoney(true)
                      }
                    }
                  } else {
                    createOrder()
                  }
                }}
                orders={orders}
                loadingCreateOrder={loadingCreateOrder}
              />
              {showModalSetUpPassCode && <ModalSetupPassCode onClose={() => setShowModalSetUpPassCode(false)} isOpen={showModalSetUpPassCode} onCreatePassCode={() => setShowModalNewPassCode(true)} />}
              {showModalLackOrMoney && <ModalLackOfMoney onClose={() => setShowModalLakeOrMoney(false)} onDeposit={() => setShowModalDeposit(true)} />}
              {/* {showModalConfirmCreateOrder && <ModalConfirmOrder onClose={() => setShowModalConfirmCreateOrder(false)} onSubmit={() => createOrder()} />} */}
              {showModalNewPassCode && <ModalCreatePassCode onClose={() => setShowModalNewPassCode(false)} />}
            </>
          )}
        </div>
      </div>
      <Tour
        rootClassName={classNames("[&>*_.ant-tour-inner>*]:p-0 [&>*_.ant-tour-inner>*]:text-xs")}
        indicatorsRender={() => null}
        open={!(loadingUpdate || isLoading || orders?.orderViews.length == 0) && openTutorial}
        onClose={() => setOpenTutorial(false)}
        steps={tutorialStepRepair}
        closeIcon={false}
      />
    </Spin>
  )
}
