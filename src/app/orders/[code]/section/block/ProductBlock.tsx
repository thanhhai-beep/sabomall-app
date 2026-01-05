import { Image, Typography } from "antd"
import classNames from "classnames"
import { isEmpty } from "lodash"
import { useRouter } from "next/navigation"
import React, { useCallback, useMemo } from "react"
import { faCopy } from "@fortawesome/pro-light-svg-icons"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { INFO_MARKETPLACE } from "@util/constant"

interface IProps {
  orderItem: any
  status: any
  formatOriginCurrency: any
  convertOriginToTargetCurrency: any
}

export const ProductBlock = (props: IProps) => {
  const { orderItem, status, formatOriginCurrency, convertOriginToTargetCurrency } = props
  const router = useRouter()
  const customAttribute = ["NEW", "CANCELED"].includes(status || "") && !!orderItem?.attributes && orderItem?.attributes !== "" ? JSON.parse(orderItem?.attributes) : orderItem?.attributes
  const isM26Order = useMemo(() => ["NEW", "CANCELED"].includes(props?.status || ""), [props?.status])
  const onOpenProductDetail = useCallback(() => {
    router.push(INFO_MARKETPLACE[orderItem?.marketplace as string]?.linkProduct(orderItem.name, orderItem.originalId || orderItem.itemId))
  }, [orderItem?.marketplace, orderItem.itemId, orderItem.name, orderItem.originalId, router])

  return (
    <div className={"w-full flex items-start gap-2"}>
      <div className="w-[80px] h-[80px] rounded-xl relative aspect-square m-0" onClick={onOpenProductDetail}>
        <Image height="100%" width="100%" className="object-contain rounded" preview={false} src={orderItem?.image ?? "/icons/sku-default.png"} />
      </div>
      <div className={"w-full"}>
        <p onClick={onOpenProductDetail} className={"m-0 text-[12px] text-[#1A1A1A] leading-[18px]"}>
          {orderItem?.name}
        </p>

        <div className={"flex justify-between mt-[2px] text-[#B1B1B1] items-center"}>
          <p className={"m-0 text-[10px] leading-[15px]"}>
            {!isEmpty(customAttribute) ? (
              customAttribute?.map((attribute: any, index: number) => (
                <span key={index} className="">
                  {attribute.name}: {attribute.value}
                  {index < customAttribute.length - 1 ? "," : ""}&nbsp;
                </span>
              ))
            ) : (
              <span>tes</span>
            )}
          </p>
          <div className={"flex items-center text-gray_600"}>
            <FontAwesomeIcon icon={faXmark} className={"text-[12px] align-middle mr-1"} />
            {!["NEW", "CANCELED"].includes(props?.status || "") ? (
              <p className={"m-0 text-[12px] leading-[18px] font-normal"}>
                {orderItem?.quantity}/{orderItem?.purchasedQuantity != null ? orderItem?.purchasedQuantity : "---"}
              </p>
            ) : (
              <p className={"m-0 text-[12px] leading-[18px] font-normal"}>{orderItem?.quantity}</p>
            )}
          </div>
        </div>
        {!isM26Order && !isEmpty(orderItem?.code) && (
          <div className={"w-full flex mt-[6px]"}>
            <div className={"px-2 py-[3px] bg-[#F6F6F6] rounded w-auto"}>
              <Typography.Paragraph
                copyable={{ text: orderItem?.code, icon: <FontAwesomeIcon icon={faCopy} className="text-gray_600 text-xs" /> }}
                className={classNames("mb-0 flex space-x-1 items-center leading-5 text-gray_600")}
              >
                <p className={"m-0 text-[10px] text-gray_600 leading-[14px]"}>ID: {orderItem.code}</p>
              </Typography.Paragraph>
            </div>
          </div>
        )}

        <div className="mt-[6px]">
          <div className="flex-1 items-center my-auto flex truncate gap-1">
            <div className="text-sm text-gray_900 text-right">{formatOriginCurrency(orderItem?.wholeSalePriceOrigin)?.formattedAmount}</div>
            <div className="text-xs text-gray_600 text-right">({convertOriginToTargetCurrency(orderItem?.wholeSalePriceOrigin)?.formattedAmount})</div>
          </div>
          <div className="flex items-center justify-end mt-2">
            <p className={"m-0 text-[12px] text-gray_900 leading-5"}>
              Tổng giá:{" "}
              <span className={"ml-1 text-[14px] font-medium text-primary"}>
                {isM26Order
                  ? formatOriginCurrency(
                      (orderItem?.priceOrigin > orderItem?.wholeSalePrice ? orderItem?.priceOrigin : orderItem?.wholeSalePrice) * (orderItem?.purchasedQuantity || orderItem?.quantity)
                    )?.formattedAmount
                  : formatOriginCurrency(orderItem?.priceOrigin * orderItem?.quantity)?.formattedAmount}
              </span>
            </p>{" "}
            <p className={"m-0 text-[12px] text-gray_600 leading-5 text-end"}>
              (
              {isM26Order
                ? convertOriginToTargetCurrency(
                    (orderItem?.priceOrigin > orderItem?.wholeSalePrice ? orderItem?.priceOrigin : orderItem?.wholeSalePrice) * (orderItem?.purchasedQuantity || orderItem?.quantity)
                  )?.formattedAmount
                : convertOriginToTargetCurrency(orderItem?.priceOrigin * orderItem?.quantity)?.formattedAmount}
              )
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
