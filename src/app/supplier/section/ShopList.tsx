"use client"

import BoxCard from "./BoxCard"
import ShopItem from "./ShopItem"
import { get, map, slice } from "lodash"
import React, { useEffect, useMemo, useState } from "react"
import { IBlocks, IShopData } from "@/type/strapi"

interface IShopListProps {
  shops: IBlocks
}

const ShopList: React.FC<IShopListProps> = ({ shops }) => {
  const title = useMemo(() => get(shops, "title", ""), [shops])
  const data: IShopData[] = useMemo(() => get(shops, "shops.data", []), [shops])
  const [lengthData, setLengthData] = useState(6)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1023)
        setLengthData(10)
      else if (window.innerWidth > 767)
        setLengthData(8)
      else setLengthData(6)
    }

    handleResize();

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <BoxCard
      title={title}
      classes="px-0 py-0"
      extra={{
        visible: true,
        label: "Khám phá",
        onClick(e) {
          e.stopPropagation()
          window.location.href = "/shops-preferential"
        },
      }}
    >
      <div className="flex flex-row overflow-x-scroll w-full gap-2 no-scrollbar md:gap-4 xl:gap-6">
        {map(slice(data, 0, lengthData), (item) => (
          <ShopItem item={item.attributes} key={item.id!} />
        ))}
      </div>
    </BoxCard>
  )
}

export default ShopList
