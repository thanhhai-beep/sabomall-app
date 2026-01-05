"use client"

import { Skeleton } from "antd"
import { get, isEmpty } from "lodash"
import React, { useMemo } from "react"
import { IProductDetail } from "@/type/ProductDetail"

type Props = {
  product: IProductDetail
  optionPrices: any[]
}

export const ProductInfo: React.FC<Props> = ({ product, optionPrices }) => {
  const isSoldOut = useMemo(() => !isEmpty(product?.soldOut), [product])

  return (
    <div className="p-2 bg-white rounded-lg">
      <div className="product_name">
        <p className="text-gray-900 text-sm md:text-lg mt-0">{get(product, "name", "")}</p>
      </div>

      <div className="product_prices mb-3 flex-1">
        {!isEmpty(optionPrices) ? (
          <div className={`grid ${optionPrices[0].values?.length > 1 ? `grid-cols-${optionPrices[0].values?.length}` : "grid-rows-2 grid-flow-col"} items-center`}>
            {optionPrices?.map((item: any, index: number) => (
              <React.Fragment key={index}>
                {!isEmpty(item?.values) &&
                  item?.values?.map((iSmall: any, iIndex: number) => (
                    <div key={`${index}${iIndex}`} className={`${item?.class} ${index === optionPrices.length - 1 && item?.values.length <= 1 ? "text-right" : ""}`}>
                      {index === optionPrices.length - 1 ? item?.values.length > 1 ? <>≥{iSmall} sản phẩm</> : <>≥{iSmall} sản phẩm</> : iSmall}
                    </div>
                  ))}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <Skeleton />
        )}
      </div>
      {isSoldOut && (
          <div className={"text-gray_600"}>
            Đã bán <span className={"text-primary font-semibold"}>{product?.soldOut < 1000 ? product?.soldOut : (product?.soldOut / 1000).toFixed(1).replace(".0", "") + "k"} </span> sản phẩm trong 90
            ngày
          </div>
        )}
    </div>
  )
}
