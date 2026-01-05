import HeaderBack from "../section/HeaderBack"
import { ShopList } from "../section/ShopList"

const ShopPreferential = async () => {
  return (
    <div className="h-screen overflow-y-hidden flex flex-col overscroll-y-none bg-gray_50">
      <HeaderBack title={"Shop Nổi Bật"} />
      <ShopList />
    </div>
  )
}

export default ShopPreferential
