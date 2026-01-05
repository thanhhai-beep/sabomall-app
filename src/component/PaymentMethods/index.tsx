import { CheckboxAntd } from "../DesignSystem/Basic/Checkbox"
import { Spin } from "antd"
import classNames from "classnames"
import { filter, includes, isEmpty, map } from "lodash"
import { PAYMENT_CB_PAY, PAYMENT_QR, PAYMENT_WORLD_FIRST } from "public/payment"
import React, { useEffect, useMemo, useState } from "react"
import { useRecoilState } from "recoil"
import { LoadingOutlined } from "@ant-design/icons"
import { Drawer } from "@component/DesignSystem/Basic/Drawer"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-light-svg-icons"
import { faAngleRight, faRotateRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { useGetPaymentMethod } from "@hook/draft-order/usePayment"
import { localStore } from "@util/LocalStore"
import { Currency, currencyCartConfirm as currencyRecoil } from "@/recoil"
import { ICustomer } from "@/type/Customer"
import { vnFormatter } from "@/util/Currency"

// const data = [
//   { image: PAYMENT_CB_PAY, title: "Tài khoản trả trước", enable: true, code: "sabomall" },
//   { image: PAYMENT_QR, title: "Chuyển khoản bằng QR Code", enable: true, code: "ck" },
//   { image: PAYMENT_WORLD_FIRST, title: "Cổng thanh toán WorldFirst", enable: true, code: "worldfirst"},
// ]

const USER_TEST = ["gobiztester01", "bichpt", "caohavan", "bichone901"]

const paymentMethodImage: { [key in string]: string } = {
  sabomall: PAYMENT_CB_PAY,
  ck: PAYMENT_QR,
  worldfirst: PAYMENT_WORLD_FIRST,
}

export const PaymentMethods = ({
  customer,
  refetch,
  loading,
  lackOfMoney,
  paymentMethod,
  // handleShowModalDeposit,
  onChangePaymentMethod,
}: {
  customer?: ICustomer[]
  refetch: () => void
  loading?: boolean
  paymentMethod?: string
  lackOfMoney: boolean
  handleShowModalDeposit?: () => void
  onChangePaymentMethod?: (paymentMethod: string) => void
}) => {
  const [currency, setCurrency] = useRecoilState(currencyRecoil)
  const [showModal, setShowModal] = useState(false)
  const { data: paymentMethodResponse } = useGetPaymentMethod(currency, !!currency)
  const currentCustomer = useMemo(() => customer?.find((e) => e.currency === currency), [customer, currency])
  const { formatCurrency, rateValue } = useCurrency()

  useEffect(() => {
    if (isEmpty(paymentMethodResponse?.data)) return

    onChangePaymentMethod?.(paymentMethodResponse?.data?.[0]?.code as string)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentMethodResponse])

  const isShowWF = useMemo(() => includes(USER_TEST, customer?.[0]?.owner), [customer])
  const getListPaymentChina = useMemo(() => {
    let data = filter(paymentMethodResponse?.data, (p) => p?.code !== "ck")
    if (!isShowWF) {
      data = filter(data, (p) => p?.code !== "worldfirst")
    }
    return data
  }, [isShowWF, paymentMethodResponse?.data])

  return (
    <>
      <div className="p-2 bg-white mt-2 flex flex-col gap-2">
        <div className={"flex gap-1 text-sm font-[590] items-center"}>
          <p className={"text-[#1A1A1A] m-0 grow"}>Phương thức thanh toán</p>

          <div className={"flex text-[#1A1A1A]"} onClick={() => setShowModal(true)}>
            <p className={" text-xs leading-[16px] m-0 font-[400]"}>
              {currency === "VND" ? (
                <span className="">
                  VNĐ <span className="text-primary">(¥1 = {vnFormatter(rateValue as number)})</span>
                </span>
              ) : (
                "Nhân dân tệ"
              )}
            </p>
            <FontAwesomeIcon icon={faAngleRight} className={"w-[14px] h-[14px] ml-1"} />
          </div>
        </div>

        <div className=" w-full flex flex-col gap-4">
          {map(currency === "CNH" ? getListPaymentChina : paymentMethodResponse?.data, (e: any, i: number) => {
            const active = paymentMethod == e.code

            return (
              <div
                key={i}
                onClick={() => {
                  if (e.enable) {
                    onChangePaymentMethod?.(e.code)
                  }
                }}
                className={classNames("flex flex-row items-center gap-2", !e.enable && "opacity-50")}
              >
                <img className={"w-[24px] h-[24px]"} src={paymentMethodImage[e.code]} />
                <div className="flex flex-col gap-1">
                  <div className="text-xs  font-semibold text-gray_900">{e.description}</div>

                  {e.code === "sabomall" && (
                    <div className={classNames("text-[10px] flex flex-row items-center gap-1  text-gray_600")}>
                      Số dư:{" "}
                      <span className={classNames("font-semibold", lackOfMoney ? "text-red_800" : "text-green_900")}>
                        {formatCurrency(currentCustomer?.balance ?? 0, currentCustomer?.currency as Currency)?.formattedAmount}
                      </span>{" "}
                      {loading ? (
                        <Spin indicator={<LoadingOutlined style={{ fontSize: 16, marginRight: 6, color: "#fff" }} spin />} />
                      ) : (
                        <FontAwesomeIcon onClick={() => refetch()} className="text-sm text-gray_600" icon={faRotateRight} />
                      )}
                    </div>
                  )}
                  {e.description && <div className="text-[10px] text-gray_600">{e.description}</div>}
                  {!e.enable && <div className="text-[10px] text-gray_600">Sắp ra mắt</div>}
                </div>
                <div className="flex-1" />
                <CheckboxAntd checked={active} disabled={!e.enable} />
              </div>
            )
          })}
        </div>
      </div>

      <Drawer
        rootClassName={css`
          .ant-drawer-content-wrapper-body,
          .ant-drawer-body {
            padding: 16px;
          }
        `}
        className="flex flex-coll"
        placement={"bottom"}
        closable={false}
        onClose={() => setShowModal(false)}
        open={showModal}
        key={"bottom"}
      >
        <div className="w-full flex relative mb-4">
          <div className="font-semibold text-base mx-auto w-fit">Chọn loại tiền thanh toán</div>
          <FontAwesomeIcon onClick={() => setShowModal(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
        </div>

        <div className=" w-full flex flex-col gap-2">
          <div
            key={"VND"}
            className={classNames("flex flex-row items-center gap-2 h-10 p-2 pr-0")}
            onClick={() => {
              setCurrency("VND")
              setShowModal(false)
              localStore.setItem("latestPaymentMethod", "VND")
            }}
          >
            <div className="flex gap-2 items-center">
              <div className={"w-6 h-6 bg-[rgba(58,161,117,0.10)] flex items-center justify-center rounded-full"}>
                <span className={"text-[#3AA175] text-[12px] leading-5"}>đ</span>
              </div>
              <div className="text-[14px] leading-[11px] text-[#1a1a1a]">{"Việt Nam đồng"}</div>
            </div>
            <div className="flex-1" />
            <CheckboxAntd type="round" checked={currency === "VND"} />
          </div>

          <div
            key={"CNH"}
            className={classNames("flex flex-row items-center gap-2 h-10 p-2 pr-0")}
            onClick={() => {
              setCurrency("CNH")
              setShowModal(false)
              localStore.setItem("latestPaymentMethod", "CNH")
            }}
          >
            <div className="flex gap-2 items-center">
              <div className={"w-6 h-6 bg-[rgba(249,71,27,0.10)] flex items-center justify-center rounded-full"}>
                <span className={"text-[#F9471B] text-[12px] leading-5"}>¥</span>
              </div>
              <div className="text-[14px] leading-[11px] text-[#1a1a1a]">{"Nhân dân tệ"}</div>
            </div>

            <div className="flex-1" />
            <CheckboxAntd type="round" checked={currency === "CNH"} />
          </div>
        </div>

        {/*<button*/}
        {/*  onClick={() => {*/}
        {/*    setShowModal(false)*/}
        {/*  }}*/}
        {/*  className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-6 mb-2"*/}
        {/*>*/}
        {/*  Xác nhận*/}
        {/*</button>*/}
      </Drawer>
    </>
  )
}
