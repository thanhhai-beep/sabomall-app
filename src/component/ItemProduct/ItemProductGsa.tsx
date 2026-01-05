"use client"

import classNames from "classnames"
import { TProductGsa } from "@/type/Product"
import { removeVietnameseAccents } from "@/util/Common"
import { appConfig } from "@/config/app"
import { windowCenter } from "@/util/help"

type Props = {
  data: TProductGsa
  className?: string
  target?: string
  href?: string
  classNameItem?: string
  index?: number
}

export const ItemProductGsa = ({ data, className, classNameItem, href, index }: Props) => {
  const image = data.image?.replace(".jpg", ".200x200.jpg") ?? data.featuredImage?.replace(".jpg", ".200x200.jpg") ?? ""
  const soldOut = data.soldOut ?? 0
  const buyerNum = data.buyerNum ?? 0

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
      <a
        // target={target}
        onClick={() => openDetail(href ? href : `${appConfig.webUrl}/products/${encodeURIComponent(removeVietnameseAccents(data?.translateName))}-u.${data?.itemId}?utm_campaign=sbm-connect&utm_source=sapo`)}
        className={classNames("product-item-container relative", className, "no-underline")}
      >
        <div className={classNames(`product-item-inner flex flex-col h-full bg-white relative rounded-lg min-w-[145px] border border-gray-100 overflow-hidden group/items hover:border-primary`, classNameItem)}>
          <div className="w-full h-[150px] overflow-hidden">
            <img src={image} className="w-full object-cover h-[150px] rounded-t-lg transition duration-500 group-hover/items:scale-110 transform-gpu" alt={data.name ?? ""} />
          </div>
          <div className="p-2 md:px-3">
            <h5 className="my-0 line-clamp-2 leading-4 text-xs md:text-sm font-normal md:mb-4 text-gray_900">{data.translateName}</h5>
            <div className={`text-xs text-gray_600 mt-1 md:mb-3`}>Đã bán {soldOut < 1000 ? soldOut : (soldOut / 1000).toFixed(1).replace(".0", "") + "k"} sản phẩm</div>
            <div className={`text-xs text-gray_600 mt-1 md:mb-2`}>{buyerNum < 1000 ? buyerNum : (buyerNum / 1000).toFixed(1).replace(".0", "") + "k"} người mua / 30 ngày</div>
          </div>
          {data?.sort && <div className="w-6 h-8 bg-primary3 absolute top-0 left-4 text-white rounded-bl-2xl rounded-br-2xl flex items-center justify-center">{((index || 0) + 1)}</div>}
        </div>
      </a>
    </>
  )
}
