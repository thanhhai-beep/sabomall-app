"use client"

import { SellerInfo } from "./SellerInfo"
import classNames from "classnames"
import { useState } from "react"
import { DrawerReputationLevel } from "@app/search/section/DrawerReputationLevel"
import { useCurrency } from "@/hook/currency"
import { IProduct } from "@/type/Product"
import { removeVietnameseAccents } from "@/util/Common"
import { vnFormatter } from "@/util/Currency"
import { appConfig } from "@/config/app"
import { windowCenter } from "@/util/help"

type Props = {
  data: IProduct
  enableSold?: boolean
  className?: string
  price: string
  repurchaseRate?: string
}

export const ItemProduct2 = ({ data, className, enableSold, price, repurchaseRate }: Props) => {
  const [openReputationLevel, setOpenReputationLevel] = useState(false)
  const image = data.image?.replace(".jpg", ".200x200.jpg") ?? data.featuredImage?.replace(".jpg", ".200x200.jpg") ?? ""
  const monthSold = data.monthSold ?? 0
  const { rateValue } = useCurrency()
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
      <a onClick={() => openDetail(`${appConfig.webUrl}/products/${encodeURIComponent(removeVietnameseAccents(data.name))}-u.${data.oid || data.id}?utm_campaign=sbm-connect&utm_source=sapo`)} className={classNames("product-item-container", className, "no-underline")}>
        <div className="product-item-inner flex flex-col w-[150px] h-full bg-white  rounded-xl relative ">
          <img src={image} className="w-full object-cover  h-[160px] rounded-t-xl" alt={data.name ?? ""} />
          <div className={"py-2"}>
            <div className="line-clamp-2 leading-4 text-xs font-normal px-2  text-gray_900">{data.name}</div>
            <div className="flex-1" />
            <div className="text-primary font-medium text-sm mt-[2px] px-2">
              {price} <span className="text-xs text-gray_600 font-normal">({vnFormatter((data.salePrice || 0) * Number(rateValue))})</span>{" "}
            </div>
            {repurchaseRate && <div className="text-xs text-gray_200 mx-2 mb-1">Tỷ lệ mua lại {repurchaseRate}</div>}
            {enableSold == true && (
              <div className={`text-xs text-gray_200 mx-2 ${sellerInfo ? "" : "mb-2"}`}>(Đã bán {monthSold < 1000 ? monthSold : (monthSold / 1000).toFixed(1).replace(".0", "") + "k"} sp)</div>
            )}

            {sellerInfo && (
              <SellerInfo
                data={sellerInfo}
                className={"cursor-pointer absolute top-0 left-0"}
                onClick={(e) => {
                  e.preventDefault() // this line prevents changing to the URL of the link href
                  setOpenReputationLevel(true)
                }}
              />
            )}
          </div>
        </div>
      </a>
      <DrawerReputationLevel open={openReputationLevel} onClose={() => setOpenReputationLevel(false)} />
    </>
  )
}
