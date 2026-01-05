import classNames from "classnames"
import { get } from "lodash"
import { FC } from "react"
import { LOGO_SHORT_GRAY } from "@/public/index"
import { IShopData } from "@/type/strapi"

interface IShopCategoryItemProps {
  category: IShopData
}

const ShopCategoryItem: FC<IShopCategoryItemProps> = ({ category }) => {
  const { name } = category.attributes
  const icon = get(category, "attributes.image.data.attributes.formats.thumbnail.url", "")
  const iconAlternativeText = get(category, "attributes.image.data.attributes.alternativeText", "")
  const categoryId = get(category, "attributes.category_id")

  return (
    <a href={categoryId ? `/shops-preferential?category=${categoryId}` : ""} rel="noreferrer" className="w-full no-underline">
      <div className="flex flex-col items-center text-center h-[100px] group">
        <div className="h-14 w-14 rounded-full mb-2 border border-neutral_300 flex items-center justify-center">
          <img src={icon || LOGO_SHORT_GRAY} alt={iconAlternativeText} className={classNames("object-contain", icon ? "w-2/3 h-2/3" : "w-[52px] h-[52px]")} />
        </div>
        <div className=" flex-1 flex items-center ">
          <div className="text-xs text-gray_900 leading-[18px] line-clamp-2 group-hover:text-primary">{name}</div>
        </div>
      </div>
    </a>
  )
}

export default ShopCategoryItem
