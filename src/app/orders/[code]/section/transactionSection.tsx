import { Divider, Image } from "antd"
import dayjs from "dayjs"
import { isEmpty } from "lodash"
import { ICON_ALIPAY, ICON_PAYMENT, ICON_WORLDFIRST } from "public/icons"
import React, { useEffect } from "react"
import { faArrowRotateBack, faFileInvoiceDollar, faMagnifyingGlassDollar } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { Currency } from "@/recoil"
import { ITransactionOrder } from "@/type/Order"

interface Props {
  listTransaction: ITransactionOrder[]
  code: string
}

export const TransactionSection: React.FC<Props> = ({ listTransaction, code }) => {
  const { formatCurrency } = useCurrency()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const renderStatus = (status: string) => {
    switch (status) {
      case "SUCCESS":
        return {
          title: "Thành công",
          color: "text-green_900",
          bg: "bg-green_100",
        }
      case "PENDING":
        return {
          title: "Đang xử lý",
          color: "text-yellow_900",
          bg: "bg-orange_100",
        }
      case "FAIL":
        return {
          title: "Thất bại",
          color: "text-red_800",
          bg: "bg-orange_200",
        }
      default:
        return {
          title: "",
          color: "",
          bg: "",
        }
    }
  }

  const renderIcon = (type: string) => {
    switch (type) {
      case "Tài khoản trả trước":
        return <img src={ICON_PAYMENT} alt={type} className="ml-1" />
      case "Alipay":
        return <img src={ICON_ALIPAY} alt={type} className="ml-1" />
      case "World First":
        return <img src={ICON_WORLDFIRST} alt={type} className="ml-1" />
      default:
        return ""
    }
  }

  const renderExceptionType = (exceptionType: string) => {
    switch (exceptionType) {
      case "Hoàn tiền":
        return {
          title: exceptionType,
          color: "text-green_900",
          icon: faArrowRotateBack,
        }
      case "Thanh toán":
        return {
          title: exceptionType,
          color: "text-primary",
          icon: faFileInvoiceDollar,
        }
      case "Truy Thu":
        return {
          title: exceptionType,
          color: "text-primary",
          icon: faMagnifyingGlassDollar,
        }
      default:
        return {
          title: "",
          color: "",
          icon: faFileInvoiceDollar,
        }
    }
  }

  return (
    <>
      <div className="p-2">
        {!isEmpty(listTransaction) && (
          <div className="text-sm font-semibold text-gray_900">
            Đơn hàng: <span className="text-primary">{code}</span>
          </div>
        )}
        <div className="mt-2 mb-20">
          <div className="grid gap-y-2">
            {!isEmpty(listTransaction) ? (
              listTransaction?.map((iTransaction) => (
                <div key={iTransaction?.txid} className="bg-white rounded-lg p-2 grid gap-y-2">
                  <div>
                    <div className="flex justify-between items-center">
                      <div>
                        <FontAwesomeIcon icon={renderExceptionType(iTransaction?.externalType)?.icon} className={`text-xs ${renderExceptionType(iTransaction?.externalType)?.color}`} />
                        <span className="text-xs text-gray_900 ml-1">{renderExceptionType(iTransaction?.externalType)?.title}</span>
                        <span className="text-[10px] text-gray_300 ml-1">{iTransaction?.nominalTimestamp ? dayjs(iTransaction?.nominalTimestamp)?.format("HH:mm DD/MM/YYYY") : ""}</span>
                      </div>
                      <div className={`text-xs font-medium rounded-xl py-1 px-4 ${renderStatus(iTransaction?.transactionStatus)?.color} ${renderStatus(iTransaction?.transactionStatus)?.bg}`}>
                        {renderStatus(iTransaction?.transactionStatus)?.title}
                      </div>
                    </div>
                    <div className="mt-1 text-[10px] text-gray_900">
                      Mã GD: <span className="text-gray_600">{iTransaction?.txid}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Phương thức</span>
                    {iTransaction?.paymentMethod ? (
                      <div className="flex items-center">
                        <span className="text-xs text-gray_900">{iTransaction?.paymentMethod}</span>
                        <span className="text-xs text-primary ml-1">({iTransaction?.currency === "CNH" ? "RMB" : "VND"})</span>
                        {renderIcon(iTransaction?.paymentMethod || "")}
                      </div>
                    ) : (
                      <span className="text-xs text-gray_900">---</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Số tiền gốc</span>
                    {Number(iTransaction?.amount) !== 0 ? (
                      <span className={`text-xs  ${["Hoàn tiền"]?.includes(iTransaction?.externalType) ? "text-green_900" : "text-primary"}`}>
                        {Number(iTransaction?.amount) > 0 && "+"}
                        {formatCurrency(Number(iTransaction?.amount), Currency?.CNH)?.formattedAmount}
                      </span>
                    ) : (
                      <span className="text-xs text-gray_900">---</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Số tiền giao dịch</span>
                    {Number(iTransaction?.transactionAmount) !== 0 ? (
                      <span className={`text-xs  ${["Hoàn tiền"]?.includes(iTransaction?.externalType) ? "text-green_900" : "text-primary"}`}>
                        {Number(iTransaction?.transactionAmount) > 0 && "+"}
                        {formatCurrency(Number(iTransaction?.transactionAmount), iTransaction?.currency === "CNH" ? Currency?.CNH : Currency?.VND)?.formattedAmount}
                      </span>
                    ) : (
                      <span className="text-xs text-gray_900">---</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Phí giao dịch</span>
                    {Number(iTransaction?.transactionFee) !== 0 ? (
                      <span className={`text-xs text-gray_900`}>
                        {formatCurrency(Number(iTransaction?.transactionFee), iTransaction?.currency === "CNH" ? Currency?.CNH : Currency?.VND)?.formattedAmount}
                      </span>
                    ) : (
                      <span className="text-xs text-gray_900">---</span>
                    )}
                  </div>
                  <Divider style={{ borderStyle: "dashed", color: "#EBEBEB" }} className="my-1" />
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-gray_900">Tổng tiền giao dịch</div>
                    {iTransaction?.totalTransactionAmount && (
                      <span className={`text-sm font-bold ${["Hoàn tiền"]?.includes(iTransaction?.externalType) ? "text-green_900" : "text-primary"}`}>
                        {Number(iTransaction?.totalTransactionAmount) > 0 && "+"}
                        {formatCurrency(Number(iTransaction?.totalTransactionAmount), iTransaction?.currency === "CNH" ? Currency?.CNH : Currency?.VND)?.formattedAmount}
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="pt-6 flex flex-col items-center h-screen overflow-hidden">
                <Image height={60} width={60} src={"/icons/empty_claim.png"} preview={false} />
                <div className="mt-6 text-xs text-gray_600">Chưa có giao dịch nào!</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
