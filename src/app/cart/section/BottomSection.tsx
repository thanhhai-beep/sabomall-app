import { Spin } from "antd"
import React, { FC, useEffect, useState } from "react"
import { LoadingOutlined } from "@ant-design/icons"
import { faChevronUp } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"

type Props = {
  setShowDetail: (value: boolean) => void
  isCheckAll: boolean
  errorQuantity: boolean
  isDisabled: boolean
  totalSkuSelect: number
  totalPrice: number
  totalMerchantSelect: number
  totalMerchant: number
  totalSkuQuantitySelect: number
  totalSku: number
  isSubmitting?: boolean
  errorBatchSize?: boolean
  onNextPage?: () => void
  onUpdateSelect: ({
    merchantId,
    skuId,
    productId,
    isCheck,
    isAll,
  }: {
    merchantId?: string | undefined
    skuId?: string | undefined
    productId?: string | undefined
    isCheck: boolean
    isAll?: boolean | undefined
  }) => void
}
export const BottomSection: FC<Props> = ({ setShowDetail, totalSkuSelect, totalPrice, onNextPage, isDisabled, isSubmitting, totalSku, errorBatchSize = false, totalMerchantSelect, totalMerchant, totalSkuQuantitySelect }) => {
  const { formatOriginCurrency } = useCurrency()
  const [windowWidth, setWindowWidth] = useState(0)

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }

    handleResize();

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="fixed bottom-[55px] pt-2 shadow-[0px_-3px_5px_0px_rgba(0,0,0,0.05)] left-0 right-0  bg-white z-50 w-full mb-1.5">
      <div className="flex flex-row justify-between px-4">
        <div className="flex flex-row items-center">
          {/* <Checkbox
            checked={isCheckAll}
            onClick={() =>
              onUpdateSelect({
                isAll: true,
                isCheck: totalSkuSelect > 0 && !isCheckAll ? false : !isCheckAll,
              })
            }
          />
          <div
            onClick={() =>
              onUpdateSelect({
                isAll: true,
                isCheck: totalSkuSelect > 0 && !isCheckAll ? false : !isCheckAll,
              })
            }
            className="text-xs text-gray_900 ml-2"
          >
            Chọn hết
          </div> */}
        </div>
        <div className="text-xs text-primary3">Tổng ({totalSku}/200) Thuộc tính</div>
      </div>
      <div className="px-4 pb-2">
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row items-center relative">
            <div className="text-sm text-gray_900">
              Tổng tiền: <span className="text-primary">{formatOriginCurrency(totalPrice)?.formattedAmount}</span>
            </div>
            {windowWidth < 768 ? <>
              <a className="absolute top-0 left-0 w-full h-full z-10 cursor-pointer" onClick={() => setShowDetail(true)}></a>
              <FontAwesomeIcon icon={faChevronUp} className="text-primary  ml-1 w-4 h-4" />
            </> : null}
          </div>
          {windowWidth >= 768 ? <div className="flex items-center grow gap-4 pl-6">
            <p className="my-0 text-sm text-gray_900">
              shop: {totalMerchantSelect}/{totalMerchant}
            </p>
            <p className="my-0 text-sm text-gray_900">
              Thuộc tính: {totalSkuSelect}
            </p>
            <p className="my-0 text-sm text-gray_900">
              Số lượng sản phẩm: {totalSkuQuantitySelect}
            </p>
          </div> : null}
          <div
            onClick={() => {
              console.log("====================================")
              console.log("totalSkuSelect > 0 && !isDisabled && !isSubmitting", totalSkuSelect > 0 && !isDisabled && !isSubmitting)
              console.log("====================================")
              if (totalSkuSelect > 0 && !isDisabled && !isSubmitting && !errorBatchSize) {
                onNextPage?.()
              }
            }}
            className={
              "no-underline flex flex-row justify-center items-center px-[20px] py-[10px] rounded-[12px] " +
              (totalSkuSelect > 0 && !isDisabled && !errorBatchSize ? "bg-primary" : "bg-primary opacity-50")
              // "bg-primary opacity-50"
            }
          >
            {isSubmitting && <Spin indicator={<LoadingOutlined style={{ fontSize: 16, marginRight: 6, color: "#fff" }} spin />} />}
            <div className="text-white text-xs font-normal ">Mua ngay</div>
          </div>
        </div>
      </div>
    </div>
  )
}
