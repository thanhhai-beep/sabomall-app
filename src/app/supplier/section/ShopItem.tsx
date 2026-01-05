import { get } from "lodash"
import Image from "next/image"
import React from "react"
import { AVATAR_SHOP_DEFAULT } from "@/public/index"
import { IShopAttributes } from "@/type/strapi"

interface IShopItemProps {
  item: IShopAttributes
}

const ShopItem: React.FC<IShopItemProps> = ({ item }) => {
  const { name, discount_percent: discountPercent, url } = item
  const image = get(item, "image.data.attributes.url", "")
  const imageAlt = get(item, "image.data.attributes.alternativeText", "")
  const shopUrl = url ? url.split("shop/") : []

  return (
    <a href={`/shop/${shopUrl[1]}` ?? "#"} className="no-underline">
      <div className="bg-white py-2 flex flex-col text-center rounded-2xl w-[146px] group px-1 border border-neutral_300">
        <div className="line-clamp-1 text-gray_900 text-xs group-hover:text-primary">{name}</div>
        <div className="px-7">
          <Image src={image || AVATAR_SHOP_DEFAULT} alt={imageAlt} height={80} width={80} className="rounded-xl my-2 object-cover" />
        </div>
        <div className="line-clamp-1 text-xs bg-gradient-to-r from-primary to-orange_600 text-transparent bg-clip-text">Giảm đến {discountPercent ?? 0}%</div>
      </div>
    </a>
  )
}

export default ShopItem
