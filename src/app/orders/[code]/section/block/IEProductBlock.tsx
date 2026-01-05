import { DrawChangeFee } from "../ModalSection/DrawChangeFee"
import { Drawer, Image, Typography } from "antd"
import classNames from "classnames"
import { isEmpty } from "lodash"
import React, { useCallback, useMemo, useState } from "react"
import { faCopy } from "@fortawesome/pro-light-svg-icons"
import { faCircleInfo } from "@fortawesome/pro-regular-svg-icons"
import { faClose } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { removeVietnameseAccents } from "@util/Common"
import { drawerStyle } from "@/app/orders/section/ListOrderM1Section/style"
import { useCurrency } from "@/hook/currency"
import { Currency } from "@/recoil"
import { IMarketplace } from "@/type/Order"

interface IEProductBlockIProps {
  orderItem: any
  status: any
  formatOriginCurrency: any
  convertOriginToTargetCurrency: any
  marketplace: IMarketplace | undefined
  checkService?: boolean
}

export const IEProductBlock = (props: IEProductBlockIProps) => {
  const { orderItem, status, formatOriginCurrency, convertOriginToTargetCurrency, marketplace } = props
  const { formatCurrency } = useCurrency()
  const [openDrawer, setOpenDrawer] = useState<boolean>(false)
  const customAttribute = ["NEW", "CANCELED"].includes(status || "") && !!orderItem?.attributes && orderItem?.attributes !== "" ? JSON.parse(orderItem?.attributes) : orderItem?.attributes
  const isM26Order = useMemo(() => ["NEW", "CANCELED"].includes(props?.status || ""), [props?.status])
  const [open, setOpen] = useState(false)
  const [quantityDraw, setQuantityDraw] = useState({ orderedQuantity: null, purchasedQuantity: null, receivedQuantity: null })

  const handleOpenProductUrl = useCallback(() => {
    if (marketplace && marketplace.code === "1688")
      return (window.location.href = `/products/${encodeURIComponent(removeVietnameseAccents(orderItem.name))}-u.${orderItem.originalId || orderItem.itemId}`)
    else return window.open(orderItem.productUrl, "_blank")
  }, [orderItem, marketplace])

  const quantity = formatCurrency(orderItem?.quantity, Currency.VND, false).formattedAmount
  const purchasedQuantity = orderItem?.purchasedQuantity != null ? formatCurrency(orderItem?.purchasedQuantity, Currency.VND, false).formattedAmount : "---"
  const receivedQuantity = orderItem?.receivedQuantity != null ? formatCurrency(orderItem?.receivedQuantity, Currency.VND, false).formattedAmount : "---"
  return (
    <div className={"w-full flex items-start gap-2"}>
      <div className="w-[64px] h-[64px] rounded-xl relative aspect-square m-0" onClick={() => handleOpenProductUrl()}>
        <Image height="100%" width="100%" className="object-fill rounded" preview={false} src={orderItem?.image ?? "/icons/sku-default.png"} />
      </div>
      <div className={"w-full"} onClick={() => handleOpenProductUrl()}>
        <p className={"m-0 text-xs text-gray_900 leading-[18px]"}>{orderItem?.name}</p>

        <div className={"flex gap-1 justify-between mt-0.5 text-gray_300 items-center"}>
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
          <div
            onClick={(e) => {
              e.stopPropagation()
              setOpen(true)
              setQuantityDraw((prevState) => ({
                ...prevState,
                orderedQuantity: orderItem?.quantity,
                purchasedQuantity: orderItem?.purchasedQuantity,
                receivedQuantity: orderItem?.receivedQuantity,
              }))
            }}
            className={"flex gap-0.5 items-center text-gray_600"}
          >
            {!["NEW", "CANCELED"].includes(props?.status || "") ? (
              <p className={"m-0 text-xs leading-[18px] font-medium whitespace-nowrap"}>
                {quantity}/{purchasedQuantity}
                {props?.checkService && `/${receivedQuantity}`}
              </p>
            ) : (
              <p className={"m-0 text-xs leading-[18px] font-medium"}>{orderItem?.quantity}</p>
            )}
            <FontAwesomeIcon icon={faCircleInfo} className={"w-3 h-3 "} />
          </div>
        </div>
        {!isM26Order && !isEmpty(orderItem?.code) && (
          <div className={"w-full flex mt-1.5"}>
            <div className={"px-2 py-[3px] bg-gray_50 rounded w-auto"}>
              <Typography.Paragraph
                copyable={{ text: orderItem?.code, icon: <FontAwesomeIcon icon={faCopy} className="text-gray_600 text-xs" /> }}
                className={classNames("mb-0 flex space-x-1 items-center leading-5 text-gray_600")}
              >
                <p className={"m-0 text-[10px] text-gray_600 leading-[14px]"}>ID: {orderItem.code}</p>
              </Typography.Paragraph>
            </div>
          </div>
        )}

        <div className={"flex justify-between mt-1.5 items-center"}>
          <div
            onClick={(e) => {
              e.stopPropagation()
              setOpenDrawer(true)
            }}
          >
            <p className={"m-0 text-xs text-gray_900 leading-5 flex items-center gap-1"}>
              {formatOriginCurrency(orderItem?.exchangedActualPrice != null ? orderItem?.exchangedActualPrice : orderItem?.wholeSalePriceOrigin, true)?.formattedAmount}
              {orderItem?.wholeSalePriceOrigin !== orderItem?.exchangedActualPrice && <FontAwesomeIcon icon={faCircleInfo} className="text-primary" />}

              {/* {checkPrice && <span className={"ml-1 text-gray_300 line-through"}>{formatOriginCurrency(orderItem?.wholeSalePriceOrigin)?.formattedAmount}</span>} */}
            </p>
            <p className={"m-0 text-xs text-gray_600 leading-5"}>
              ({convertOriginToTargetCurrency(orderItem?.exchangedActualPrice != null ? orderItem?.exchangedActualPrice : orderItem?.wholeSalePriceOrigin)?.formattedAmount})
            </p>
          </div>
          <div>
            <p className={"m-0 text-xs text-gray_900 leading-5"}>
              Tổng giá:{" "}
              <span className={"ml-1 font-medium text-[14px] text-primary"}>
                {formatOriginCurrency((orderItem?.exchangedActualPrice != null ? orderItem?.exchangedActualPrice : orderItem?.wholeSalePriceOrigin) * orderItem?.purchasedQuantity)?.formattedAmount}
              </span>
            </p>
            <p className={"m-0 text-xs text-gray_600 leading-5 text-end"}>
              (
              {
                convertOriginToTargetCurrency((orderItem?.exchangedActualPrice != null ? orderItem?.exchangedActualPrice : orderItem?.wholeSalePriceOrigin) * orderItem?.purchasedQuantity)
                  ?.formattedAmount
              }
              )
            </p>
          </div>
        </div>
      </div>
      <Drawer
        rootClassName={drawerStyle}
        title={
          <div className={"text-center relative"}>
            <div className={"text-[14px]"}>Số lượng sản phẩm</div>
            <FontAwesomeIcon onClick={() => setOpen(false)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
          </div>
        }
        closeIcon={null}
        open={open}
        placement={"bottom"}
        height={"auto"}
        onClose={() => setOpen(false)}
        destroyOnClose
      >
        <div className={"flex flex-col gap-4 h-auto items-start justify-start mb-20"}>
          <div className={"w-full flex justify-between items-center"}>
            <p className={"text-gray_600 text-[14px] leading-5 m-0"}>Số lượng đặt</p>
            <p className={"text-gray_900 text-[14px] leading-5 m-0"}>{`${
              quantityDraw?.orderedQuantity ? `${formatCurrency(quantityDraw?.orderedQuantity, Currency.VND, false).formattedAmount} sản phẩm` : "---"
            }`}</p>
          </div>
          <div className={"w-full flex justify-between items-center"}>
            <p className={"text-gray_600 text-[14px] leading-5 m-0"}>Số lượng giao</p>
            <p className={"text-gray_900 text-[14px] leading-5 m-0"}>{`${
              quantityDraw?.purchasedQuantity ? `${formatCurrency(quantityDraw?.purchasedQuantity, Currency.VND, false).formattedAmount} sản phẩm` : "---"
            }`}</p>
          </div>
          {props?.checkService && (
            <div className={"w-full flex justify-between items-center"}>
              <p className={"text-gray_600 text-[14px] leading-5 m-0"}>Số lượng kiểm</p>
              <p className={"text-gray_900 text-[14px] leading-5 m-0"}>{`${
                quantityDraw?.receivedQuantity ? `${formatCurrency(quantityDraw?.receivedQuantity, Currency.VND, false).formattedAmount} sản phẩm` : "---"
              }`}</p>
            </div>
          )}
        </div>
        <div className={"w-full bg-primary text-[14px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"} onClick={() => setOpen(false)}>
          Xác nhận
        </div>
      </Drawer>
      <DrawChangeFee
        openDrawer={openDrawer}
        setOpenDrawer={setOpenDrawer}
        title="Đơn giá sản phẩm thay đổi"
        content={
          orderItem?.wholeSalePriceOrigin > orderItem?.exchangedActualPrice
            ? "Đơn giá sản phẩm được giảm"
            : orderItem?.wholeSalePriceOrigin < orderItem?.exchangedActualPrice
              ? "Đơn giá sản phẩm thay đổi do người bán cập nhật"
              : ""
        }
        oldPrice={orderItem?.wholeSalePriceOrigin}
        newPrice={orderItem?.exchangedActualPrice}
      />
    </div>
  )
}
