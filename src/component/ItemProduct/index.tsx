"use client"

// import { SellerInfo } from "./SellerInfo"
import classNames from "classnames"
import { useState } from "react"
import { DrawerReputationLevel } from "@app/search/section/DrawerReputationLevel"
import { vnFormatter } from "@util/Currency"
import { appConfig } from "@/config/app"
import { useCurrency } from "@/hook/currency/useCurrency"
import { IProduct } from "@/type/Product"
import { removeVietnameseAccents } from "@/util/Common"
import { windowCenter } from "@/util/help"

type Props = {
  data: IProduct
  enableSold?: boolean
  className?: string
  target?: string
  href?: string
  isDefaultSizeImage?: boolean
  isShowPriceCore?: boolean
  isProductStrapi?: boolean
}

export const ItemProduct = ({ data, className, enableSold, href, isDefaultSizeImage, isShowPriceCore, isProductStrapi }: Props) => {
  const [openReputationLevel, setOpenReputationLevel] = useState(false)
  const image = isDefaultSizeImage ? data?.image : data?.image?.replace(".jpg", ".200x200.jpg") ?? data?.featuredImage?.replace(".jpg", ".200x200.jpg") ?? ""
  const monthSold = data.monthSold ?? 0
  const { formatOriginCurrency, rateValue } = useCurrency()
  const sellerInfo = data.sellerInfo

  const openDetail = (url: string) => {
    windowCenter({
        url: url,
        title: 'Sabomall',
        w: window.innerWidth - 400,
        h: window.innerHeight - 100
    })
  }

  return (
    <>
      <div className={classNames("product-item-container relative group transition-all duration-300 ease-in-out", className, "no-underline")}>
        <a
          // target={target}
          onClick={() => openDetail(href ? href : `${appConfig.webUrl}/products/${encodeURIComponent(removeVietnameseAccents(data.name))}-u.${data.oid || data.id}?utm_campaign=sbm-connect&utm_source=sapo`)}
          className={classNames("no-underline absolute top-0 left-0 w-full h-full z-10")}
        ></a>
        <div className="product-item-inner flex flex-col w-[150px] h-full bg-white rounded-lg border border-gray-100 overflow-hidden group-hover:border-primary">
          <div className="w-full h-[160px] overflow-hidden">
            <img src={image ?? ""} className="w-full object-cover h-[160px] rounded-t-[0.44rem] transition duration-500 group-hover:scale-110 transform-gpu" alt={data.name ?? ""} />
          </div>
          <div className={"py-2 md:pb-4"}>
            <h5 className="my-0 mb-1 line-clamp-2 leading-4 text-xs font-normal px-2 md:text-sm md:mb-2 text-gray_900">{data.name}</h5>
            <div className="flex-1" />
            {isShowPriceCore && data.price && (
              <div className="flex items-end mt-[2px] mb-1">
                <div className={classNames("text-primary text-xs mt-[1px] px-2", data.salePrice && "line-through")}>{formatOriginCurrency(data.price as number).formattedAmount}</div>
                <span className={classNames("text-xs text-gray_600", data.salePrice && "line-through")}>({vnFormatter((data.price ?? 0) * Number(rateValue))})</span>{" "}
              </div>
            )}
            {(!isProductStrapi || (isProductStrapi && data.salePrice)) && (
              <div className="text-primary font-medium text-sm md:text-base px-2">
                {formatOriginCurrency(data.salePrice as number).formattedAmount} <div className="text-xs text-gray_600 font-normal my-1">{vnFormatter((data.salePrice ?? 0) * Number(rateValue))}</div>{" "}
              </div>
            )}

            {enableSold == true && (
              <div className={`text-xs text-gray_200 mt-1 ml-2 ${sellerInfo ? "" : "mb-2"}`}>Đã bán {monthSold < 1000 ? monthSold : (monthSold / 1000).toFixed(1).replace(".0", "") + "k"} sản phẩm</div>
            )}
            {/* {sellerInfo && (
              <SellerInfo
                data={sellerInfo}
                className={"absolute top-0 left-0"}
                onClick={(e) => {
                  e.preventDefault()
                  setOpenReputationLevel(true)
                }}
              />
            )} */}
          </div>
        </div>
      </div>
      <DrawerReputationLevel open={openReputationLevel} onClose={() => setOpenReputationLevel(false)} />
    </>
  )
}
