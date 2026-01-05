"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { FormCreateAddressSection } from "@app/address/create/no-ssr/section/FormCreateAddressSection"
import { TitlePage } from "@component/TitlePage"
import { faAngleLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const CreateAddressContainer = () => {
  const searchParams = useSearchParams()
  const router = useRouter()

  return (
    <div className="flex flex-col h-full w-screen bg-white min-h-screen overflow-y-hidden">
      <TitlePage
        title={`Thêm địa chỉ ${searchParams.get("typeConfirm") === "VN" ? "Việt Nam" : searchParams.get("typeConfirm") === "CN" ? "Trung Quốc" : "mới"}`}
        leftIcon={searchParams.get("typeConfirm") !== "utxnk" && <FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-gray_900 font-light"} onClick={() => router.back()} />}
      />
      <FormCreateAddressSection />
    </div>
  )
}
