"use client"

import BoxCard from "./BoxCard"
import ShopItem from "./ShopItem"
import { get, map, slice } from "lodash"
import React, { useMemo } from "react"
import { IBlocks, IShopData } from "@/type/strapi"

interface IShopListProps {
  shops: IBlocks
}

const ShopList: React.FC<IShopListProps> = ({ shops }) => {
  const title = useMemo(() => get(shops, "title", ""), [shops])
  const data: IShopData[] = useMemo(() => get(shops, "shops.data", []), [shops])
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
      <div className="flex flex-row overflow-x-scroll w-full gap-2 no-scrollbar">
        {map(slice(data, 0, 6), (item) => (
          <ShopItem item={item.attributes} key={item.id!} />
        ))}
      </div>
    </BoxCard>
  )
}

export default ShopList
