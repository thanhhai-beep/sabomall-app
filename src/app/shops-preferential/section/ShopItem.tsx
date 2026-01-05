import { TShopPreferential } from "../types"
import { get } from "lodash"
import Image from "next/image"
import Link from "next/link"
import { FC } from "react"

type IProps = {
  shop: TShopPreferential
}

export const ShopItem: FC<IProps> = ({ shop }) => {
  return (
    <Link href={`/shop/${shop.shopId}`} className="no-underline py-2 flex flex-col items-center text-center rounded-2xl w-full group">
      <div className="px-7">
        <Image src={get(shop, "shopAvatar") || `/avtdefaultshop.png`} alt={""} height={90} width={90} className="rounded-xl my-2 object-cover " />
      </div>
      <div className="line-clamp-1 text-gray_900 text-xs group-hover:text-primary mb-2">{get(shop, "shopName")}</div>
      <div className="h-[16px]">
        <div className="line-clamp-1 text-xs bg-gradient-to-r from-primary to-orange_600  text-transparent bg-clip-text">Giảm đến {Math.ceil((shop.customerDiscountRate * shop.discountRate) / 100) ?? 0}%</div>
      </div>
    </Link>
  )
}
