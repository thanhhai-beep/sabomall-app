import { isEmpty } from "lodash"
import Image from "next/image"
import { useMemo } from "react"
import { IProductDetail } from "@type/ProductDetail"

type Props = {
  product: IProductDetail
}

export const DeliveryTime: React.FC<Props> = ({ product }) => {
  const isShippingTimeGuarantee = useMemo(() => !isEmpty(product?.productShippingInfo?.shippingTimeGuarantee), [product])

  return (
    isShippingTimeGuarantee && (
      <div className="flex  gap-2 bg-white p-2 flex-col">
        <div className="text-sm text-gray_900 font-medium">Giao hàng nội địa Trung Quốc</div>
        <div className="flex items-start  gap-1 ">
          <Image src={"/icons/icon_shipping_time.png"} alt={""} width={18} height={15} />
          {DeliveryTimeMapping[product?.productShippingInfo?.shippingTimeGuarantee]}
        </div>
      </div>
    )
  )
}

const DeliveryTimeMapping: { [key: string]: any } = {
  shipIn24Hours: (
    <div className="text-xs text-gray_700">
      Giao hàng trong <span className="text-primary font-medium">24h</span>
    </div>
  ),
  shipIn48Hours: (
    <div className="text-xs text-gray_700">
      Giao hàng trong <span className="text-primary font-medium">48h</span>
    </div>
  ),
}
