import ProductItem from "./ProductItem"
import { List } from "antd"
import React from "react"
import { EIProductInfo } from "@/type/EIInformation"

function ProductList({ products }: { products: EIProductInfo[] }) {
  return (
    <section className="p-2 bg-white">
      <div className="space-y-2">
        <div className="">
          <span className="capitalize text-sm font-semibold">Kê khai hàng hoá</span>
        </div>
        <List dataSource={products} renderItem={(item, idx) => <ProductItem item={item} idx={idx} />} />
      </div>
    </section>
  )
}

export default ProductList
