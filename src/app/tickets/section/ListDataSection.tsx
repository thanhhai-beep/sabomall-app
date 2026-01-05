import { LoadingSectionTicket } from "./LoadingSection"
import { Divider, Image, List, Typography } from "antd"
import classNames from "classnames"
import dayjs from "dayjs"
import { isEmpty } from "lodash"
import { useRouter } from "next/navigation"
import React from "react"
import InfiniteScroll from "react-infinite-scroll-component"
import { faCopy } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { ITicket } from "@/type/Ticket"

interface Props {
  listClaim: ITicket[]
  loading: boolean
  isSearch: boolean
  totalTicket: number
  loadMoreData: () => void
}

export const ListDataSection: React.FC<Props> = ({ listClaim, loading, isSearch, totalTicket, loadMoreData }) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const router = useRouter()

  const renderProduct = (claim: ITicket) => {
    const findIndexStr = claim?.name?.includes("Sản phẩm") ? claim?.name?.indexOf("Sản") : null
    const finalText = findIndexStr ? claim?.name?.substring(findIndexStr, claim?.name?.length) : ""
    if (finalText) {
      return <div className="text-xs text-green_400 mt-1">{finalText}</div>
    }
    return ""
  }

  return (
    <>
      {loading && isEmpty(listClaim) ? (
        <div className="mt-10 grid gap-y-2 px-2 relative z-10">
          {Array.from({ length: 4 }).map((item, index) => (
            <LoadingSectionTicket key={index} />
          ))}
        </div>
      ) : (
        <div className="mt-20 grid gap-y-2 px-2 relative z-10">
          {!isEmpty(listClaim) ? (
            <>
              <InfiniteScroll
                dataLength={listClaim.length}
                next={loadMoreData}
                hasMore={listClaim.length < totalTicket}
                loader={listClaim.length !== 0 && listClaim?.length < totalTicket ? <LoadingSectionTicket /> : false}
                scrollableTarget="scrollableDiv"
              >
                <List
                  dataSource={listClaim}
                  renderItem={(iClaim) => (
                    <div onClick={() => router.push(`/tickets/${iClaim?.code}`)} key={iClaim?.id} className="bg-white rounded-lg py-3 px-2 my-2 mx-2 ">
                      <div className="flex justify-between">
                        <div className="flex items-centerngnng">
                          <span className="text-xs text-gray_600">Mã khiếu nại:</span>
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
                      <div className="flex justify-between mt-1 items-start">
                        <div className="flex items-center">
                          <span className="text-sm text-gray_900">Đơn hàng:</span>
                          <span className="ml-1">
                            <Typography.Paragraph
                              copyable={{
                                icon: <FontAwesomeIcon icon={faCopy} className="text-gray_600 text-sm" />,
                              }}
                              className={classNames("text-sm text-gray_900 mb-0", "[&.ant-typography>.ant-typography-copy>.anticon-copy]:!text-gray_600")}
                            >
                              {iClaim?.relatedOrder}
                            </Typography.Paragraph>
                          </span>
                        </div>
                        <div className="text-[10px] text-gray_600 mt-2">{dayjs(iClaim?.createdAt).format("YYYY-MM-DD HH:mm:ss")}</div>
                      </div>
                      {renderProduct(iClaim)}

                      <Divider className="m-0 my-2 " />
                      <div className="flex justify-between">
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
                  )}
                />
              </InfiniteScroll>
            </>
          ) : (
            <div className="pt-6 flex flex-col items-center h-screen overflow-hidden">
              <Image height={60} width={60} src={"/icons/empty_claim.png"} preview={false} />
              <div className="mt-6 text-xs text-gray_600">{isSearch ? "Không tìm kiếm được khiếu nại nào" : "Chưa có khiếu nại nào"}</div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
