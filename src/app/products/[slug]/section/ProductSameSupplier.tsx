"use client"

import { Skeleton } from "antd"
import { get, isEmpty } from "lodash"
import React, { useEffect, useState } from "react"
import { vnFormatter } from "@util/Currency"
import { ProductApi } from "@/api/Client/ProductApi"
import { useCurrency } from "@/hook/currency"
import { IProduct } from "@/type/Product"
import { IProductDetail } from "@/type/ProductDetail"
import { parseQueryStringToObject, removeVietnameseAccents } from "@/util/Common"

type Props = {
  product: IProductDetail
}

export const ProductSameSupplier: React.FC<Props> = ({ product }) => {
  const [data, setData] = useState<IProduct[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const { formatOriginCurrency, rateValue } = useCurrency()
  useEffect(() => {
    handleGetData(product?.categoryId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product])

  const handleGetData = (categoryId?: string) => {
    setLoading(true)
    ProductApi.searchProduct({
      categoryId: Number(categoryId),
      isFromTheSameSupplier: true,
      supplierId: product?.merchant?.id,
      size: 7,
      page: 1,
    })
      .then((res) => {
        const data = get(res, "data", [])
        if (categoryId && isEmpty(data)) {
          handleGetData()
        } else {
          const otherProducts: IProduct[] = []
          let stt = 0
          data.map((item) => {
            if (item.oid !== product.oid && stt < 10) {
              stt++
              otherProducts.push(item)
            }
          })
          setData(otherProducts)
        }
      })
      .catch(() => {
        setData([])
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <div className="rounded-xl bg-no-repeat bg-center overflow-hidden bg-cover bg-white md:px-4 px-2">
      <div className="text-ms text-gray_900 font-medium pt-2">Các sản phẩm khác của Shop</div>
      {loading ? (
        <Skeleton />
      ) : (
        <div className="bg-white py-2 rounded-xl">
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {data?.map((e: any, index) => {
              const dataProduct = { ...e, oid: parseQueryStringToObject(e.url) }
              const image = dataProduct.image?.replace(".jpg", ".200x200.jpg") ?? dataProduct.featuredImage?.replace(".jpg", ".200x200.jpg") ?? ""
              return (
                <div key={index}>
                  <a
                    target="_blank"
                    href={`/products/${encodeURIComponent(removeVietnameseAccents(dataProduct.name))}-u.${dataProduct.oid || dataProduct.id}`}
                    className="product-item-container no-underline mb-2"
                  >
                    <div className="product-item-inner flex flex-col w-full h-full bg-white  rounded-xl  ">
                      <img src={image} className="w-full object-cover h-[120px] rounded-t-xl" alt={dataProduct.name ?? ""} />
                      <div className="line-clamp-2 leading-4 text-xs font-normal px-2 mt-2 text-gray_900">{dataProduct.name}</div>
                      <div className="flex-1" />
                      <div className="text-primary font-medium text-sm mt-[2px] px-2">
                        {formatOriginCurrency(dataProduct.salePrice as number).formattedAmount}{" "}
                        <span className="text-xs text-gray_600 font-normal">({vnFormatter((dataProduct.salePrice ?? 0) * Number(rateValue))})</span>{" "}
                      </div>
                    </div>
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
