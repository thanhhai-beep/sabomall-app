import { Divider, Image, Typography } from "antd"
import classNames from "classnames"
import dayjs from "dayjs"
import { isEmpty } from "lodash"
import { useRouter } from "next/navigation"
import React, { useEffect } from "react"
import { faCopy } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { useCurrency } from "@/hook/currency"
import { IClaim } from "@/type/Order"

interface Props {
  listClaim: IClaim[]
  code: string
  orderDetail: any
}

export const ClaimSection: React.FC<Props> = ({ listClaim, code, orderDetail }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const router = useRouter()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const renderProduct = (claim: IClaim) => {
    const findIndexStr = claim?.name?.includes("Sản phẩm") ? claim?.name?.indexOf("Sản") : null
    const finalText = findIndexStr ? claim?.name?.substring(findIndexStr, claim?.name?.length) : ""
    if (finalText) {
      return <div className="text-xs text-green_400 mt-1">{finalText}</div>
    }
    return ""
  }

  return (
    <>
      <div className="p-2">
        {!isEmpty(listClaim) && (
          <div className="text-sm font-semibold text-gray_900">
            Đơn hàng: <span className="text-primary">{code}</span>
          </div>
        )}
        <div className="mt-2 mb-20">
          <div className="grid gap-y-2">
            {!isEmpty(listClaim) ? (
              listClaim?.map((iClaim) => (
                <div onClick={() => router.push(`/tickets/${iClaim?.code}?from=orderDetail&ord_stt=${orderDetail?.status}`)} key={iClaim?.id} className="bg-white rounded-lg py-3 px-2 ">
                  <div className="flex justify-between">
                    <div className="flex">
                      <span className="text-xs text-gray_900 font-medium">Mã khiếu nại:</span>
                      <span className="ml-1">
                        <Typography.Paragraph
                          copyable={{
                            icon: <FontAwesomeIcon icon={faCopy} className="text-gray_600 text-sm" />,
                          }}
                          className={classNames("text-xs text-gray_600 mb-0", "[&.ant-typography>.ant-typography-copy>.anticon-copy]:!text-gray_600")}
                        >
                          {iClaim?.code}
                        </Typography.Paragraph>
                      </span>
                    </div>
                    <span style={{ color: iClaim?.publicStateNewView?.color || "" }} className={`text-xs`}>
                      {`${iClaim?.publicStateNewView?.name}${iClaim?.archived ? " (Đã đóng)" : ""}`}
                    </span>
                  </div>
                  {renderProduct(iClaim)}
                  <div className="text-[10px] text-gray_600 mt-1">{dayjs(iClaim?.createdAt).format("YYYY-MM-DD HH:mm:ss")}</div>
                  <Divider className="m-0 my-2 " />
                  <div className="flex justify-between">
                    <span className="text-xs text-gray_600">Lý do</span>
                    <span className="text-xs text-gray_gray_900">{iClaim?.reasonView?.name || "---"}</span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray_600">Tiền hoàn</span>
                    {iClaim?.totalRefund ? (
                      <div className="flex justify-end">
                        <div className={`${iClaim?.totalRefund ? "text-green_900" : "text-gray_900"} text-xs`}>{formatOriginCurrency(iClaim?.totalRefund)?.formattedAmount}</div>
                        <div className="text-xs text-gray_600 ml-1">({convertOriginToTargetCurrency(iClaim?.totalRefund)?.formattedAmount})</div>
                      </div>
                    ) : (
                      <span className="text-xs text-gray_gray_900">---</span>
                    )}
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray_600">Phương án xử lý</span>
                    <span className="text-xs text-gray_gray_900 font-medium">{iClaim?.solutionView?.name || "---"}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="pt-6 flex flex-col items-center h-screen overflow-hidden">
                <Image height={60} width={60} src={"/icons/empty_claim.png"} preview={false} />
                <div className="mt-6 text-xs text-gray_600">Chưa có khiếu nại nào!</div>
                <Button
                  size="large"
                  onClick={() => router.push(`/tickets/create?orderCode=${code}`)}
                  className="mt-6 text-base leading-5 font-normal !shadow-none"
                  title="Tạo khiếu nại"
                  variant="primary"
                />
              </div>
            )}
          </div>
        </div>
        {listClaim?.length > 0 && (
          <div className="fixed left-0 right-0 bottom-0  z-50 p-4 bg-white">
            <Button
              size="large"
              onClick={() => router.push(`/tickets/create?orderCode=${code}`)}
              className="w-full text-base leading-5 font-normal !shadow-none"
              title="Tạo khiếu nại"
              variant="primary"
            />
          </div>
        )}
      </div>
    </>
  )
}
