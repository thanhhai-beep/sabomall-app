"use client"

import classNames from "classnames"
import { get, isNil } from "lodash"
import Image from "next/image"
import { FC } from "react"
import { css } from "@emotion/css"
import { useCurrency } from "@/hook/currency"
import { vnFormatter } from "@/util/Currency"

interface IProductShopListItemProps {
  product: any
}

const ProductShopListItem: FC<IProductShopListItemProps> = ({ product }) => {
  const image = get(product, "image.data.attributes.url", "")
  const url = get(product, "url", "")
  const salePrice = get(product, "sale_price", "")
  const price = get(product, "price", "")
  const { formatOriginCurrency, rateValue } = useCurrency()
  const bgGradient = css(`background: linear-gradient(90deg, #FF4000 0%, #FF7500 100%);`)
  const arrayUrl = url.split("products/")

  return (
    <a href={`/products/${arrayUrl[1]}`} rel="noreferrer" className="w-full no-underline">
      <div className="flex flex-col justify-center">
        <div className={"rounded-xl mb-0.5 overflow-hidden h-[116px] w-[116px] p-0.5 flex items-center justify-center " + bgGradient}>
          <Image src={image} alt="" height={112} width={112} className={"object-contain rounded-xl"} />
        </div>
        {salePrice && price && (
          <div className="flex items-baseline mt-0.5">
            <div className={classNames("text-[10px] text-gray_600 leading-4", !isNil(salePrice) && salePrice && price && !isNil(price) && "line-through")}>
              {formatOriginCurrency(price as number).formattedAmount}
            </div>
            <span className={classNames("text-[10px] text-gray_600 leading-4 ml-0.5", !isNil(salePrice) && salePrice && price && !isNil(price) && "line-through")}>
              ({vnFormatter((price ?? 0) * Number(rateValue))})
            </span>
          </div>
        )}
        {(salePrice || price) && (
          <div className="flex items-baseline">
            <div className="text-xs text-primary font-bold leading-5">
              {salePrice ? formatOriginCurrency(salePrice as number).formattedAmount : formatOriginCurrency(price as number).formattedAmount}
            </div>
            <span className="text-[10px] text-gray_600 ml-0.5">({salePrice ? vnFormatter((salePrice ?? 0) * Number(rateValue)) : vnFormatter((price ?? 0) * Number(rateValue))})</span>
          </div>
        )}
      </div>
    </a>
  )
}

export default ProductShopListItem
