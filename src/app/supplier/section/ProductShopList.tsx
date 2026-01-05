import BoxCard from "./BoxCard"
import ProductShopListItem from "./ProductShopListItem"
import { get, map, slice } from "lodash"
import { FC } from "react"
import { IBlocks } from "@/type/strapi"

interface IProductShopListProps {
  campaigns: IBlocks[]
}

const ProductShopList: FC<IProductShopListProps> = ({ campaigns }) => {
  return map(campaigns, (item) => (
    <BoxCard title={item.name} key={item.id}>
      <div className="grid grid-cols-3 gap-2 md:grid-cols-5 md:gap-4 lg:grid-cols-6">
        {map(slice(get(item, "products.data", []), 0, 6), (product: any) => (
          <ProductShopListItem product={product?.attributes} key={product.id} />
        ))}
      </div>
    </BoxCard>
  ))
}

export default ProductShopList
