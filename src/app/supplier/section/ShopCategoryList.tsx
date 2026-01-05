"use client"

import BoxCard from "./BoxCard"
import ShopCategoryItem from "./ShopCategoryItem"
import { get, map, slice } from "lodash"
import { FC, useEffect, useMemo, useState } from "react"
import { IBlocks } from "@/type/strapi"

interface IShopCategoryListProps {
  categories: IBlocks
}

const ShopCategoryList: FC<IShopCategoryListProps> = ({ categories }) => {
  const [lengthData, setLengthData] = useState(6)
  const title = useMemo(() => get(categories, "title", ""), [categories])
  const data: any[] = useMemo(() => get(categories, "shops.data", []), [categories])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1023)
        setLengthData(6)
      else if (window.innerWidth > 767)
        setLengthData(5)
      else setLengthData(4)
    }

    handleResize();

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <BoxCard
      title={title}
      extra={{
        visible: data.length > 4,
        label: "Khám phá",
        onClick(e) {
          e.stopPropagation()
        },
      }}
    >
      <div className="grid grid-cols-4 gap-x-2 gap-y-6 pt-4 md:grid-cols-5 lg:grid-cols-6">
        {map(slice(data, 0, lengthData), (category) => (
          <ShopCategoryItem category={category} key={category.id} />
        ))}
      </div>
    </BoxCard>
  )
}

export default ShopCategoryList
