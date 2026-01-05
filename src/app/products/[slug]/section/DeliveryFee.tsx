import { Popover, Spin } from "antd"
import { isEmpty, isNil } from "lodash"
import { useRouter } from "next/navigation"
import React, { useEffect } from "react"
import { useRecoilState } from "recoil"
import { faCircleQuestion, faLocationDot } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { useGetExpectedFee } from "@hook/ProductDetail/useGetExpectedFee"
import { locationGetFee } from "@recoil/location"
import { IProductDetail } from "@type/ProductDetail"

type TProps = {
  product?: IProductDetail
  isLogin?: boolean
  variants?: any
  setOpenModalSelectAddress: any
}

export const DeliveryFee: React.FC<TProps> = ({ product, setOpenModalSelectAddress, isLogin, variants }: TProps) => {
  const { formatOriginCurrency, convertOriginToTargetCurrency } = useCurrency()
  const router = useRouter()
  const paramsDelivery = variants
  // const [openModalCreateAddress, setOpenModalCreateAddress] = useState(false)
  const [location, setLocation] = useRecoilState(locationGetFee)

  const { locationDefault, isFetchingAddress, listAddressVN, isFetchingConfigLocation, isFetchingFee, dataGetFee } = useGetExpectedFee({
    product,
    paramsDelivery,
    isLogin,
    location,
  })

  useEffect(() => {
    !isEmpty(locationDefault) && setLocation({ locationDefault, listAddressVN })
  }, [locationDefault, listAddressVN, setLocation])

  const onChangeLocation = () => {
    !isEmpty(location?.listAddressVN) ? setOpenModalSelectAddress(true) : router.replace(`/address/create?redirectBackUrl=${window.location.href}`)
  }

  return (
    <div>
      <div className="text-sm text-gray_900 font-medium">Thông tin vận chuyển</div>
      <span className="text-gray_700 text-xs mt-2 flex items-start gap-1 text-ellipsis ">
        <FontAwesomeIcon icon={faLocationDot} className="mr-1 w-4 h-4" />
        <div>
          <span className={"whitespace-nowrap text-gray_600"}>Giao điến:</span>
          {isFetchingConfigLocation || isFetchingAddress ? (
            <Spin size={"small"} className={"ml-2"} />
          ) : (
            <span className="text-gray_900 ml-1 ">
              {!isEmpty(listAddressVN) ? location?.locationDefault?.location?.display : location?.locationDefault?.address}
              <span className={" ml-1 text-green_400 whitespace-nowrap"} onClick={onChangeLocation}>
                Đổi địa chỉ
              </span>
            </span>
          )}
        </div>
      </span>
      <div className={"bg-gray_50 rounded p-2 flex text-gray_900 flex-col gap-2 mt-3"}>
        <div className={"gap-2 items-center text-xs flex font-medium"}>
          Phí nhập hàng dự kiến
          <Popover
            trigger={"click"}
            color={"#fff"}
            overlayInnerStyle={{
              padding: 8,
            }}
            content={
              <div className={"text-xs"}>
                <div className={"text-gray_600"}>Lưu ý: Khi lên đơn, phí ước lượng có thể khác nhau tùy vào địa chỉ nhận hàng</div>
              </div>
            }
          >
            <FontAwesomeIcon icon={faCircleQuestion} className={"w-4 h-4 text-gray_300 mb-0.5"} />
          </Popover>
        </div>
        <>
          <div className={"flex justify-between text-xs"}>
            <div className={"text-gray_700 text-xs"}>Phí vận chuyển quốc tế</div>
            {isFetchingFee ? (
              <Spin />
            ) : (
              <>
                {!isNil(dataGetFee?.internationalShippingFee) ? (
                  <div>
                    <span>{formatOriginCurrency(dataGetFee?.internationalShippingFee as number).formattedAmount}</span>
                    <span className={"text-gray_700 "}> ({convertOriginToTargetCurrency(dataGetFee?.internationalShippingFee as number)?.formattedAmount})</span>
                  </div>
                ) : (
                  <span>---</span>
                )}
              </>
            )}
          </div>
          <div className={"flex justify-between text-xs"}>
            <div className={"text-gray_700"}>Phí vận chuyển nội địa VN</div>
            {isFetchingFee ? (
              <Spin />
            ) : (
              <>
                {!isNil(dataGetFee?.vietnamDomesticShippingFee) ? (
                  <div>
                    <span>{formatOriginCurrency(dataGetFee?.vietnamDomesticShippingFee as number).formattedAmount}</span>
                    <span className={"text-gray_700 "}> ({convertOriginToTargetCurrency(dataGetFee?.vietnamDomesticShippingFee as number)?.formattedAmount})</span>
                  </div>
                ) : (
                  <span>---</span>
                )}
              </>
            )}
          </div>
          <div className={"flex justify-between text-xs"}>
            <div className={"text-gray_700 text-xs"}>Phí đảm bảo hàng hoá bắt buộc</div>
            {isFetchingFee ? (
              <Spin />
            ) : (
              <>
                {!isNil(dataGetFee?.goodsProtectionFee) ? (
                  <div>
                    <span>{formatOriginCurrency(dataGetFee?.goodsProtectionFee as number).formattedAmount}</span>
                    <span className={"text-gray_700 "}> ({convertOriginToTargetCurrency(dataGetFee?.goodsProtectionFee as number)?.formattedAmount})</span>
                  </div>
                ) : (
                  <span>---</span>
                )}
              </>
            )}
          </div>
        </>
      </div>
    </div>
  )
}
