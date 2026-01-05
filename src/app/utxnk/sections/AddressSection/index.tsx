"use client"

import { Checkbox, Drawer, Space } from "antd"
import classNames from "classnames"
import lodash, { isEmpty } from "lodash"
import { useCallback, useEffect, useMemo, useState } from "react"
import { SelectAddressBook } from "@component/SelectAddressBook"
import { css } from "@emotion/css"
import { faChevronRight } from "@fortawesome/pro-light-svg-icons"
import { faClose, faLocationDot, faPlus } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetListAddress } from "@hook/useAddress"
import { AddressView, LocationView } from "@type/Address"
import { OrderView } from "@type/Order"
import { findLocationWithLevel, flattenLocation } from "@util/Common"
import { CheckboxAntd } from "@/component/DesignSystem/Basic/Checkbox"

interface Props {
  draftOrders: OrderView[]
  onChange?: (customerAddress: AddressView | null | undefined) => void
  typeCart?: string
  initAddress?: AddressView
  setIsHandleChange: (data: boolean) => void
  isHandleChange: boolean
}

const drawerStyle = css`
  .ant-drawer-content-wrapper,
  .ant-drawer-content {
    border-radius: 16px 16px 0 0;
  }

  .ant-drawer-header {
    border-bottom: none;
  }

  .drawer-select-address-book {
    .ant-drawer-body {
      padding-top: 0;
    }
  }
`

const mapShippingWithCountry: any = {
  standard_shipping: "VN",
  self_shipping: "CN",
}

enum ShippingType {
  STANDARD_SHIPPING = "standard_shipping",
  SELF_SHIPPING = "self_shipping",
}

const shippingTitle = {
  standard_shipping: "Qua đơn vị được ủy thác",
  self_shipping: "Tự chọn đơn vị vận chuyển",
}

export const AddressSectionUtxnk = (props: Props) => {
  const [isShowSelectAddressBook, setIsShowSelectAddressBook] = useState(false)
  const { data: dataCustomerAddressResponse, isLoading } = useGetListAddress()
  const [isShowChooseUTXK, setIsShowChooseUTXK] = useState(false)
  const dataCustomerAddressList = useMemo(() => dataCustomerAddressResponse?.data || [], [dataCustomerAddressResponse])
  const { draftOrders, typeCart, initAddress, setIsHandleChange, isHandleChange } = props
  const [customerAddress, setCustomerAddress] = useState<AddressView | null | undefined>(undefined)
  const [shippingType, setShippingType] = useState(ShippingType.STANDARD_SHIPPING)
  const [isShowModalInfoShipping, setIsShowModalShipping] = useState<string | null>(null)
  const [addressBookListByCountry, setAddressBookListByCountry] = useState<AddressView[] | undefined>(undefined)
  const flattenedLocations = flattenLocation(customerAddress?.location || ({} as LocationView))
  const country = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const province = flattenedLocations.find((el: LocationView) => el.type === "PROVINCE")?.name
  const locationLevel1 = flattenedLocations[2]?.name
  const locationLevel2 = flattenedLocations[3]?.name
  const locationLevel3 = flattenedLocations?.length === 5 ? flattenedLocations[4]?.name : ""

  const addNewAddressBookUrl = useMemo(
    () =>
      `/address/create?redirectBackUrl=${window.location.href}&country=${shippingType === "standard_shipping" ? "VN" : "CN"}&initialize=${
        isEmpty(dataCustomerAddressList) ? "new" : ""
      }&typeConfirm=${typeCart}`,
    [shippingType, dataCustomerAddressList, typeCart]
  )

  const handleChangeAddressBook = (addressId: number | string) => {
    const customerAddress = dataCustomerAddressList?.find((x) => Number(x.id) === Number(addressId))
    setCustomerAddress(customerAddress)
    props?.onChange?.(customerAddress)
    setIsHandleChange(true)
  }

  const handleChangeShippingType = (value: ShippingType) => {
    setShippingType(value)
    const newAddressList = dataCustomerAddressList?.filter((x) => findLocationWithLevel(x.location, "parent", "COUNTRY") === mapShippingWithCountry[value])
    if (!newAddressList || lodash.isEmpty(newAddressList)) {
      setCustomerAddress(null)
    } else {
      const defaultAddress = newAddressList?.find((x) => x.defaultAddress)
      if (defaultAddress) {
        setCustomerAddress(defaultAddress)
      } else {
        setCustomerAddress(newAddressList[0])
      }

      setAddressBookListByCountry(newAddressList)
    }
  }

  const calculateAddressBookListCountryByShippingType = useCallback(
    (shippingType: string) => {
      const newAddressList = dataCustomerAddressList?.filter((x) => findLocationWithLevel(x.location, "parent", "COUNTRY") === mapShippingWithCountry[shippingType])
      if (newAddressList && !lodash.isEmpty(newAddressList)) {
        setAddressBookListByCountry(newAddressList)
      }
    },
    [dataCustomerAddressList]
  )

  useEffect(() => {
    if (!isLoading) {
      const latestDraftOrders = draftOrders[0]
      let found = dataCustomerAddressList?.find((x) => Number(x.id) === Number(latestDraftOrders?.addressId))
      if (isEmpty(found)) {
        const utxnkAdds = dataCustomerAddressList?.filter((iFil) => findLocationWithLevel(iFil.location, "parent", "COUNTRY") === "VN")
        found = utxnkAdds?.find((x) => x.defaultAddress) || utxnkAdds[0]
        setAddressBookListByCountry(utxnkAdds)
      }
      if (!isEmpty(initAddress) && isHandleChange) {
        found = initAddress
      }
      if (!isEmpty(found)) {
        setCustomerAddress(found)
        props?.onChange?.(found)
        const countryCode = findLocationWithLevel(found.location, "parent", "COUNTRY")
        if (countryCode === "VN") {
          setShippingType(ShippingType.STANDARD_SHIPPING)
          calculateAddressBookListCountryByShippingType(ShippingType.STANDARD_SHIPPING)
        } else {
          setShippingType(ShippingType.SELF_SHIPPING)
          calculateAddressBookListCountryByShippingType(ShippingType.SELF_SHIPPING)
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calculateAddressBookListCountryByShippingType, draftOrders, dataCustomerAddressList, typeCart, initAddress, isLoading])

  return (
    <div className={"bg-white my-2 p-2"}>
      <div className="flex justify-between items-center mb-2">
        <div className={"text-gray_900 text-sm font-medium "}>Vận chuyển</div>
        <span className="text-xs text-gray_600" onClick={() => setIsShowChooseUTXK(true)}>
          {shippingTitle[shippingType]}
          <FontAwesomeIcon icon={faChevronRight} className={classNames("text-gray_600 mt-0.5 text-[10px] ml-1")} />
        </span>
      </div>

      <Drawer
        rootClassName={drawerStyle}
        className={"drawer-select-address-book"}
        title={
          <div className={"text-center relative"}>
            Vận chuyển
            <FontAwesomeIcon onClick={() => setIsShowChooseUTXK(false)} className={"absolute top-[5px] right-[10px] text-gray_2_400"} icon={faClose} />
          </div>
        }
        closeIcon={null}
        open={isShowChooseUTXK}
        placement={"bottom"}
        height={"auto"}
        onClose={() => setIsShowChooseUTXK(false)}
      >
        <Checkbox.Group value={[shippingType]} className={"flex"}>
          <Space direction="vertical" className="flex-1">
            <div
              className="flex justify-between items-center gap-4"
              onClick={() => {
                setIsShowChooseUTXK(!(ShippingType.STANDARD_SHIPPING !== shippingType))
                handleChangeShippingType(ShippingType.STANDARD_SHIPPING)
              }}
            >
              <div>
                <span className={"flex items-center gap-[8px] text-[12px] text-gray_900 font-medium"}>Qua đơn vị được ủy thác</span>
                <div className="text-[10px] text-gray_600">Đơn hàng của bạn sẽ được thông quan và vận chuyển về Việt Nam thông qua nền tảng từ các đối tác vận hành của SaboMall.</div>
              </div>
              <CheckboxAntd
                type="round"
                value={"standard_shipping"}
                className="[&.ant-checkbox-wrapper>.ant-checkbox-checked>.ant-checkbox-inner]:rounded-[50%] [&.ant-checkbox-wrapper>.ant-checkbox>.ant-checkbox-inner]:rounded-[50%] [&.ant-checkbox-wrapper>.antd-checkbox>.ant-checkbox-inner]:rounded-[50%]"
              />
            </div>
            {typeCart !== "utxnk" && (
              <div
                className="flex justify-between items-center gap-4"
                onClick={() => {
                  setIsShowChooseUTXK(!(ShippingType.SELF_SHIPPING !== shippingType))
                  handleChangeShippingType(ShippingType.SELF_SHIPPING)
                }}
              >
                <div>
                  <span className={"flex items-center gap-[8px] text-[12px] text-gray_900 font-medium"}>Tự chọn đơn vị vận chuyển</span>
                  <div className="text-[10px] text-gray_600">
                    Bạn có thể tự do lựa chọn một đối tác của riêng bạn mà không thông qua SaboMall để vận hành hàng hoá theo mong muốn. Lưu ý: SaboMall không thu phí và không chịu trách nhiệm đảm bảo
                    về an toàn hàng hoá sau khi đơn hàng được thanh toán.
                  </div>
                </div>
                <CheckboxAntd
                  type="round"
                  value={"self_shipping"}
                  className="[&.ant-checkbox-wrapper>.ant-checkbox-checked>.ant-checkbox-inner]:rounded-[50%] [&.ant-checkbox-wrapper>.ant-checkbox>.ant-checkbox-inner]:rounded-[50%] [&.ant-checkbox-wrapper>.antd-checkbox>.ant-checkbox-inner]:rounded-[50%]"
                />
              </div>
            )}
          </Space>
        </Checkbox.Group>
      </Drawer>

      <div className={"mb-1"} onClick={() => setIsShowSelectAddressBook(true)}>
        <div className="flex gap-x-1">
          <FontAwesomeIcon className={"text-primary"} icon={faLocationDot} />
          <span className={"text-gray_600 text-[12px] font-semibold"}>Địa chỉ Việt Nam</span>
        </div>
        {!isEmpty(customerAddress) && (
          <div className="flex-1 flex justify-between items-center">
            <div>
              <div className={"flex justify-between items-center"}>
                <div className={"flex gap-[4px]"}>
                  <span className={"text-[12px] text-gray_900 font-medium"}>{customerAddress?.fullname}</span>
                  <span className={"text-[12px] text-gray_600 font-normal"}>{customerAddress?.phone}</span>
                </div>
              </div>
              <div className={"text-[12px] text-gray_900 font-normal"}>
                {country === "VN"
                  ? `${customerAddress?.detail}, ${customerAddress?.location?.display}`
                  : `${province ? `${province}, ` : ""}${locationLevel1 ? `${locationLevel1}, ` : ""}${locationLevel2 ? `${locationLevel2}, ` : ""}${
                      locationLevel3 ? `${locationLevel3}, ` : ""
                    }${customerAddress?.detail}`}
              </div>
            </div>
            <FontAwesomeIcon icon={faChevronRight} className={classNames("text-gray_600 mt-0.5 text-xs ml-1")} />
          </div>
        )}
      </div>

      {isEmpty(customerAddress) && (
        <div className={"mt-2"}>
          <a className={" text-primary text-center text-xs no-underline"} href={addNewAddressBookUrl}>
            Thêm địa chỉ mới <FontAwesomeIcon className="text-primary" icon={faPlus} />
          </a>
        </div>
      )}

      {isShowSelectAddressBook && (
        <Drawer
          rootClassName={drawerStyle}
          className={"drawer-select-address-book"}
          title={
            <div className={"text-center relative"}>
              Chọn địa chỉ
              <FontAwesomeIcon onClick={() => setIsShowSelectAddressBook(false)} className={"absolute top-[5px] right-[10px] text-gray_2_400"} icon={faClose} />
            </div>
          }
          closeIcon={null}
          open={true}
          placement={"bottom"}
          height={"auto"}
          onClose={() => setIsShowSelectAddressBook(false)}
        >
          <SelectAddressBook
            showAddButton={true}
            showEditButton={true}
            value={customerAddress?.id}
            onChange={(value) => {
              setIsShowSelectAddressBook(false)
              handleChangeAddressBook(value)
            }}
            addNewAddressBookUrl={addNewAddressBookUrl}
            addressBookList={addressBookListByCountry}
            typeCart={typeCart}
          />
        </Drawer>
      )}

      {isShowModalInfoShipping === "standard_shipping" && (
        <Drawer
          rootClassName={drawerStyle}
          title={
            <div className={"text-center relative"}>
              <div className={"text-[14px]"}>
                Vận chuyển qua đối tác của <span className={"text-primary font-bold"}>SaboMall</span>
              </div>
              <FontAwesomeIcon onClick={() => setIsShowModalShipping(null)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
            </div>
          }
          closeIcon={null}
          open={true}
          placement={"bottom"}
          height={"auto"}
          onClose={() => setIsShowModalShipping(null)}
        >
          <div className={"mb-[48px] text-[12px]"}>Đơn hàng của bạn sẽ được thông quan và vận chuyển về Việt Nam thông qua nền tảng từ các đối tác vận hành của SaboMall.</div>

          <div className={"w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"} onClick={() => setIsShowModalShipping(null)}>
            Tôi đã hiểu
          </div>
        </Drawer>
      )}

      {isShowModalInfoShipping === ShippingType.SELF_SHIPPING && (
        <Drawer
          rootClassName={drawerStyle}
          title={
            <div className={"text-center relative"}>
              <div className={"text-[14px]"}>Tự chọn đơn vị vận chuyển</div>
              <FontAwesomeIcon onClick={() => setIsShowModalShipping(null)} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
            </div>
          }
          closeIcon={null}
          open={true}
          placement={"bottom"}
          height={"auto"}
          onClose={() => setIsShowModalShipping(null)}
        >
          <div className={"mb-[16px] text-[12px]"}>Bạn có thể tự do lựa chọn một đối tác của riêng bạn mà không thông qua SaboMall để vận hành hàng hoá theo mong muốn.</div>
          <div className={"text-[12px]"}>Lưu ý: SaboMall không thu phí và không chịu trách nhiệm đảm bảo về an toàn hàng hoá sau khi đơn hàng được thanh toán.</div>
          <div className={"mt-[48px] w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"} onClick={() => setIsShowModalShipping(null)}>
            Tôi đã hiểu
          </div>
        </Drawer>
      )}
    </div>
  )
}
