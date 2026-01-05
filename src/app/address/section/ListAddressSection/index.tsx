import { Badge, TabsProps } from "antd"
import { filter, isEmpty } from "lodash"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import React, { useEffect, useState } from "react"
import { AddressesSection } from "@app/address/section/ListAddressSection/AddressesSection"
import { AddressTabs } from "@app/address/section/ListAddressSection/style"
import { Button } from "@component/DesignSystem/Basic"
import { faPlus } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { AddressView } from "@type/Address"
import { findLocationWithLevel } from "@util/Common"

interface IProps {
  addresses: AddressView[]
}

export const ListAddressSection: React.FC<IProps> = ({ addresses }) => {
  const searchParams = useSearchParams()
  const [currentTab, setCurrentTab] = useState(searchParams.get("tab") || "VN")
  const [countriesAddress, setCountriesAddress] = useState<{ vn: AddressView[]; cn: AddressView[] }>({ vn: [], cn: [] })

  useEffect(() => {
    addresses?.forEach((address) => {
      const countryCode = findLocationWithLevel(address?.location, "parent", "COUNTRY")
      // eslint-disable-next-line no-unsafe-optional-chaining
      if (countryCode === "VN") setCountriesAddress((prevState) => ({ ...prevState, vn: [...prevState?.vn, address] }))
      // eslint-disable-next-line no-unsafe-optional-chaining
      if (countryCode === "CN") setCountriesAddress((prevState) => ({ ...prevState, cn: [...prevState?.cn, address] }))
    })

    return () => setCountriesAddress({ vn: [], cn: [] })
  }, [addresses])

  const renderLabel = (title: string, count?: any) => (
    <div className={"text-[#B1B1B1] h-6 flex items-center gap-1 text-xs leading-[16px]"}>
      {`${title} `} {Number(count) > 0 && <Badge style={{ minWidth: "1.25rem", backgroundColor: "#B1B1B1" }} className="mr-1 z-[900]" overflowCount={9999} count={count} />}
    </div>
  )

  const items: TabsProps["items"] = [
    {
      key: "VN",
      label: renderLabel("Việt Nam", countriesAddress["vn"]?.length),
      children: <AddressesSection addresses={countriesAddress["vn"]} />,
      disabled: false,
    },
    {
      key: "CN",
      label: renderLabel("Trung Quốc", countriesAddress["cn"]?.length),
      children: <AddressesSection addresses={countriesAddress["cn"]} />,
      disabled: searchParams.get("typeConfirm") === "utxnk",
    },
  ]

  return (
    <div className="p-0 mb-20 overflow-y-scroll mt-10">
      <div>
        <AddressTabs className="bg-[#f6f6f6]" tabBarStyle={{ marginBottom: 0 }} activeKey={currentTab} items={filter(items, { disabled: false })} onChange={(key: string) => setCurrentTab(key)} />
      </div>

      {!isEmpty(countriesAddress[currentTab === "VN" ? "vn" : "cn"]) ? (
        <div className={"bg-white p-4 border-t-[1px] border-[#EBEBEB] border-solid fixed bottom-0 w-screen"}>
          <Button
            onClick={() => {
              window.location.href = `/address/create?country=${currentTab}`
            }}
            className={`h-10 text-base font-normal`}
            block
            type="primary"
            size="large"
            title="Thêm địa chỉ mới"
          />
        </div>
      ) : (
        <div className={"flex flex-col justify-center items-center mt-10 px-2"}>
          <Image width={100} height={120} src={"/img/address/empty.png"} alt={"empty"} />
          <p className={"text-[#5A5A5A] text-xs text-center"}>{`Bạn chưa có địa chỉ nhận hàng tại ${currentTab === "VN" ? "Việt Nam" : "Trung Quốc"}. Vui lòng thêm địa chỉ nhận hàng mới`}</p>
          <Button
            onClick={() => {
              window.location.href = `/address/create?country=${currentTab}`
            }}
            className={`h-10 w-[202px] px-5 py-[10px] text-base leading-[22px] font-normal`}
            block
            type="primary"
            variant="secondary"
            size="large"
            title={`Thêm địa chỉ ${currentTab === "VN" ? "Việt Nam" : "Trung Quốc"}`}
            icon={<FontAwesomeIcon icon={faPlus} />}
            iconPlacement={"right"}
          />
        </div>
      )}
    </div>
  )
}
