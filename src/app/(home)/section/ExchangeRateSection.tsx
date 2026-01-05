"use client"

import { useState } from "react"
import { faXmark } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@/hook/currency"
import { Currency } from "@/recoil"

export const ExchangeRateSection = () => {
  const { rateTargetToMidCurrency, formatCurrency } = useCurrency()
  const [hide, setHide] = useState(true)
  return (
    <>
      {hide && (
        <div className="flex items-center fixed w-screen bottom-[60px] px-2 py-1 bg-black opacity-60 z-10">
          <div className="flex-1 flex items-center text-[10px]">
            <img className="w-6" src="/favicon.ico" alt="" />
            <span className="text-white z-[999]">Tỷ giá hiện tại: (¥1 = {formatCurrency(rateTargetToMidCurrency as number, Currency.VND).formattedAmount})</span>
          </div>
          <FontAwesomeIcon onClick={() => setHide(false)} icon={faXmark} className="text-white z-[999] text-sm" />
        </div>
      )}
    </>
  )
}
