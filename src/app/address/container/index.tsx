"use client"

import { Spin } from "antd"
import { useRouter } from "next/navigation"
import React from "react"
import { LoadingOutlined } from "@ant-design/icons"
import { InitializeAddressSection } from "@app/address/section/InitializeAddressSection"
import { ListAddressSection } from "@app/address/section/ListAddressSection"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetListAddress } from "@hook/useAddress"

export const AddressContainer = () => {
  const router = useRouter()
  const { data: addressesResponse, isLoading } = useGetListAddress()

  return (
    <div className="flex flex-col h-full w-screen bg-white min-h-screen">
      <TitlePage title={"Địa chỉ của tôi"} leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => router.push("profile")} />} />
      {isLoading ? (
        <Spin className={"mt-20"} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
      ) : addressesResponse?.data && addressesResponse?.data?.length > 0 ? (
        <ListAddressSection addresses={addressesResponse?.data} />
      ) : (
        <InitializeAddressSection />
      )}
    </div>
  )
}
