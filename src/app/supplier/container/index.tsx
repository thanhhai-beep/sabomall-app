import Banner from "../section/Banner"
import BoxCard from "../section/BoxCard"
import HeaderBack from "../section/HeaderBack"
import { ProductList } from "../section/ProductList"
import ProductShopList from "../section/ProductShopList"
import ShopCategoryList from "../section/ShopCategoryList"
import ShopList from "../section/ShopList"
import { filter, find, get, isEmpty } from "lodash"
import { FC } from "react"
import { BottomTab } from "@/component/BottomTab"
import { IBlocks, IPagesData, StrapiResponse } from "@/type/strapi"

interface ISupplierSectionProps {
  supplierData: StrapiResponse<IPagesData>
  logged: boolean
}

const SupplierSection: FC<ISupplierSectionProps> = async ({ supplierData, logged }) => {
  const dataFormat = get(supplierData, "data.0", [])
  const blocks: IBlocks[] = get(dataFormat, "attributes.blocks", [])
  const shops = find<IBlocks>(blocks, { code: "shop-outstanding" }) || ({} as IBlocks)
  const campaigns: IBlocks[] = filter(blocks, { code: "campaign" }) || ({} as IBlocks)
  const shopCategory = find<IBlocks>(blocks, { code: "shop-category" }) || ({} as IBlocks)
  const specialProduct = find<IBlocks>(blocks, { code: "special-product" }) || ({} as IBlocks)
  const banners = find<IBlocks>(blocks, { code: "banner" }) || ({} as IBlocks)
  const title = supplierData?.data?.[0]?.attributes?.name
  return (
    <div className="h-screen overflow-y-hidden flex flex-col overscroll-y-none bg-gray_50 pb-10">
      <HeaderBack title={title} />

      <div className="flex flex-col gap-2 px-2 py-4 pt-2 overflow-y-auto">
        <BoxCard classes="flex flex-col">
          {banners && !isEmpty(banners) && <Banner banners={banners} />}
          {shops && !isEmpty(shops) && (
            <>
              <div className="my-1"></div>
              <ShopList shops={shops} />
            </>
          )}
        </BoxCard>
        {campaigns && !isEmpty(campaigns) && <ProductShopList campaigns={campaigns} />}
        {shopCategory && !isEmpty(shopCategory) && <ShopCategoryList categories={shopCategory} />}
        {specialProduct && !isEmpty(specialProduct) && <ProductList specialProduct={specialProduct} />}
      </div>
      <BottomTab activeKey="home" logged={logged} />
    </div>
  )
}

export default SupplierSection
