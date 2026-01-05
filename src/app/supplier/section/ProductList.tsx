"use client"

import { get, map, uniqueId } from "lodash"
import { FC, useMemo } from "react"
import styled from "styled-components"
import { ItemProduct } from "@/component/ItemProduct"
import { IProduct } from "@/type/Product"
import { IBlocks } from "@/type/strapi"

const StyledItemProduct = styled(ItemProduct)`
  .product-item-inner {
    width: 100% !important;
  }
`
interface IProductList {
  specialProduct?: IBlocks
}

export const ProductList: FC<IProductList> = ({ specialProduct }) => {
  const title = useMemo(() => get(specialProduct, "name", ""), [specialProduct])
  const products = useMemo(() => get(specialProduct, "products.data", []), [specialProduct])
  const productsData = map(products, (item) => ({
    ...item?.attributes,
    featuredImage: get(item, "attributes.image.data.attributes.url", ""),
    image: get(item, "attributes.image.data.attributes.url", ""),
    name: get(item, "attributes.name", ""),
    monthSold: get(item, "attributes.sold", 0),
    marketplace: get(item, "attributes.market_places.data.0.name", ""),
    salePrice: get(item, "attributes.sale_price", 0),
    href: get(item, "attributes.url", ""),
    cost: get(item, "attributes.price", 0),
  }))

  const getProductUrl = (url: string) => {
    const arrayUrl = url.split("products/")
    return `/products/${arrayUrl[1] || ""}`
  }

  return (
    <div className=" flex flex-col px-2 py-4 gap-2">
      <div className=" text-base font-bold text-gray_900">{title}</div>
      <div className=" grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5 xl:gap-5">
        {productsData.map((product) => {
          return <StyledItemProduct key={uniqueId("product_item_")} data={product as IProduct} enableSold isDefaultSizeImage href={getProductUrl(product.href)} isShowPriceCore isProductStrapi />
        })}
      </div>
    </div>
  )
}
