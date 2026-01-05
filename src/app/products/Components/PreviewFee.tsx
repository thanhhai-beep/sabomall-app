import { DeliveryFee } from "../[slug]/section/DeliveryFee"
import { Collapse, Divider, Popover, Spin } from "antd"
import { filter, isEmpty, isNil, map, sumBy } from "lodash"
import { useMemo, useState } from "react"
import { styled } from "styled-components"
import { useDebounceValue } from "usehooks-ts"
import { faCircleQuestion } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { usePreviewFeeQuery } from "@hook/draft-order/usePreviewFee"
import { IProductDetail } from "@type/ProductDetail"

type Props = {
  variants?: any
  product?: IProductDetail
  isLogin?: boolean
  formRef: any
  setOpenModalSelectAddress: any
}

export const PreviewFee: React.FC<Props> = ({ variants, setOpenModalSelectAddress, product, isLogin }: Props) => {
  const [activeKey, setActiveKey] = useState<string | string[]>()

  // useEffect(() => {
  //   if (!isLogin) {
  //     const authenticationUrl = new URL(appConfig.loginRootUrl as string, appConfig.appUrl).toString()
  //     redirect(authenticationUrl)
  //   }
  // }, [isLogin])

  const { convertOriginToTargetCurrency, formatOriginCurrency } = useCurrency()

  const totalQuantity = useMemo(() => sumBy(variants, "quantity") || 0, [variants])
  const totalPrice = useMemo(() => sumBy(variants, "totalPrice") || 0, [variants])
  const payload = useMemo(() => {
    return filter(variants, (item) => item.quantity > 0).reduce((acc, item) => {
      return item?.variants.length === 0
        ? [
            ...acc,
            {
              unitPrice: item?.price,
              itemId: product?.oid,
              specId: item?.specId,
              quantity: item?.quantity,
              sellerOpenId: product?.sellerOpenId,
            },
          ]
        : [
            ...acc,
            ...map(item?.variants, (variant) => {
              const { specId, price, quantity } = variant
              return {
                unitPrice: price,
                itemId: product?.oid,
                specId: specId,
                quantity,
                sellerOpenId: product?.sellerOpenId,
              }
            }),
          ]
    }, [])
  }, [product, variants])

  const [payloadDebounce] = useDebounceValue(
    filter(payload, (item) => item.quantity > 0),
    1000
  )

  const { data: previewFeeData, error, isLoading: isFetchPreviewFee } = usePreviewFeeQuery(payloadDebounce, isLogin && totalQuantity > 0 && !isEmpty(payloadDebounce))

  return (
    <>
      <CollapseTyled
        ghost
        className={"mt-2"}
        expandIconPosition={"end"}
        activeKey={activeKey}
        onChange={(key) => setActiveKey(key)}
        items={[
          {
            key: "fee",
            label: <span className="text-gray_600 text-xs">{!isEmpty(activeKey) ? "Thu gọn" : "Xem giảm giá và phí nhập hàng dự kiến"}</span>,
            children: (
              <>
                <div className="my-2 mb-2 bg-white">
                  <DeliveryFee setOpenModalSelectAddress={setOpenModalSelectAddress} product={product} variants={variants} isLogin={isLogin} />
                </div>
                <div className={"text_gray_600 flex justify-between text-xs leading-[18px] "}>
                  <div className={"grid gap-2"}>
                    <span>Phí vận chuyển nội địa Trung Quốc</span>
                    <span className={"flex items-center gap-1"}>
                      <span>Giảm giá hội viên</span>
                      <Popover
                        trigger={"click"}
                        color={"#fff"}
                        overlayInnerStyle={{
                          padding: 8,
                        }}
                        content={
                          <div className={"text-xs "}>
                            <div className={"text-gray_600 "}>Giảm giá hội viên sẽ giảm trên tổng tiền vốn nhập hàng:</div>
                            <div className={"text-green_400 font-medium"}>Vốn nhập hàng = Tiền hàng + phí vận chuyển nội địa TQ.</div>
                          </div>
                        }
                      >
                        <FontAwesomeIcon icon={faCircleQuestion} className={"w-4 h-4 text-gray_300 mb-0.5"} />
                      </Popover>
                    </span>
                    <span>Tổng cộng</span>
                  </div>

                  <div className={"grid gap-2 justify-items-end"}>
                    {isFetchPreviewFee && totalQuantity > 0 ? (
                      <Spin size={"small"} />
                    ) : (
                      <span>
                        {!isNil(previewFeeData?.localShippingCost) ? (
                          <>
                            <span>{formatOriginCurrency(previewFeeData?.localShippingCost as number).formattedAmount}</span>
                            <span className={"text-gray_600 "}> ({convertOriginToTargetCurrency(previewFeeData?.localShippingCost as number)?.formattedAmount})</span>
                          </>
                        ) : (
                          "---"
                        )}
                      </span>
                    )}
                    {isFetchPreviewFee && totalQuantity > 0 ? (
                      <Spin size={"small"} />
                    ) : (
                      <span>
                        {!isNil(previewFeeData?.memberPriceDiscount) ? (
                          <>
                            <span>{formatOriginCurrency(previewFeeData?.memberPriceDiscount as number).formattedAmount}</span>
                            <span className={"text-gray_600 "}> ({convertOriginToTargetCurrency(previewFeeData?.memberPriceDiscount as number)?.formattedAmount})</span>
                          </>
                        ) : (
                          "---"
                        )}
                      </span>
                    )}
                    <span>{totalQuantity} sản phẩm</span>
                  </div>
                </div>
                <div className={"text-gray_700 text-xs mt-2"}>{error?.response?.status && "Thêm sản phẩm để nhận ưu đãi hội viên!!!"}</div>
                <Divider className="my-2" />
              </>
            ),
          },
        ]}
      />
      <div className="flex justify-between items-center text-xs mb-1.5">
        <div className="">Tiền hàng</div>
        {isLogin && isFetchPreviewFee && totalQuantity > 0 ? (
          <Spin />
        ) : !isNil(previewFeeData?.amount) ? (
          <div className="text-gray_300 text-right ">
            <span className="text-primary text-sm font-semibold"> {formatOriginCurrency(previewFeeData?.amount as number)?.formattedAmount}</span>
            <span className="text-gray_600 ml-1">( {convertOriginToTargetCurrency(previewFeeData?.amount as number)?.formattedAmount})</span>
          </div>
        ) : (
          <div className="text-gray_300 text-right ">
            <span className="text-primary text-sm font-semibold">{formatOriginCurrency(totalPrice)?.formattedAmount}</span>
            <span className="text-gray_600 ml-1">({convertOriginToTargetCurrency(totalPrice)?.formattedAmount})</span>
          </div>
        )}
      </div>
    </>
  )
}

const CollapseTyled = styled(Collapse)`
  .ant-collapse-header,
  .ant-collapse-content-box {
    padding: 0 !important;
  }

  .ant-collapse-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .ant-collapse-header-text {
    width: fit-content;
    margin-inline-end: 0 !important;
    flex: unset !important;
  }

  .ant-collapse-header {
    justify-content: center;
  }

  .ant-collapse-expand-icon {
    padding: 0 !important;
    transform: rotate(-90deg);
    color: #7d7e7e;
  }
  .ant-collapse-item-active .ant-collapse-expand-icon {
    transform: rotate(0deg) !important;
    padding: 0 !important;
  }
`
