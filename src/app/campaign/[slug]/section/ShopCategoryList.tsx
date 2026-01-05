"use client"

import BoxCard from "./BoxCard"
import ShopCategoryItem from "./ShopCategoryItem"
import { get, map, slice } from "lodash"
import { FC, useMemo, useState } from "react"
import { IBlocks } from "@/type/strapi"

interface IShopCategoryListProps {
  categories: IBlocks
}

const ShopCategoryList: FC<IShopCategoryListProps> = ({ categories }) => {
  const [lengthData, setLengthData] = useState(4)
  const title = useMemo(() => get(categories, "title", ""), [categories])
  const data: any[] = useMemo(() => get(categories, "shops.data", []), [categories])

  return (
    <BoxCard
      title={title}
      extra={{
        visible: data.length > 4,
        label: "Khám phá",
        onClick(e) {
          e.stopPropagation()
          setLengthData(data.length > 4 ? data.length - 1 : 7)
        },
      }}
    >
      <div className="grid grid-cols-4 gap-x-2 gap-y-6 pt-4">
        {map(slice(data, 0, lengthData), (category) => (
          <ShopCategoryItem category={category} key={category.id} />
        ))}
      </div>
    </BoxCard>
  )
}

export default ShopCategoryList
