"use client"

import { DrawerChangePaymentPassword } from "../components/DrawerChangePaymentPassword"
import { DrawerForgotPaymentPassword } from "../components/DrawerForgotPaymentPassword"
import { DrawerNotification } from "../components/DrawerNotification"
import { DrawerPaymentPassword } from "../components/DrawerPaymentPassword"
import { DrawerSetupPaymentPassword } from "../components/DrawerSetupPaymentPassword"
import { DrawerShowWarning } from "../components/DrawerShowWarning"
import { Avatar, Divider, Skeleton } from "antd"
import { get } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { faAngleLeft, faLock } from "@fortawesome/pro-light-svg-icons"
import { faRotateLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { TitlePage } from "@/component/TitlePage"
import { useCurrency } from "@/hook/currency"
import { useCustomer } from "@/hook/draft-order/useCustomer"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { Currency } from "@/recoil"
import { localStore } from "@/util/LocalStore"

export const currencyTitle = {
  [Currency.VND]: "Việt Nam Đồng",
  [Currency.CNH]: "Nhân Dân Tệ",
}

export const PrepaidAccountContainer = () => {
  const router = useRouter()
  const params = useSearchParams()

  const [profile] = useState(() => localStore.getJson("loggedUser"))
  const { formatCurrency } = useCurrency()
  const { customer, refetch, isLoading } = useCustomer()
  const [isOpenPaymentPwd, setIsOpenPaymentPwd] = useState<boolean>(false)
  const [isOpenChangePaymentPwd, setIsOpenChangePaymentPwd] = useState<boolean>(false)
  const [isOpenForgotPaymentPwd, setIsOpenForgotPaymentPwd] = useState<boolean>(false)
  const [isOpenNotification, setIsOpenNotification] = useState<boolean>(false)
  const [isSetupPaymentPwd, setIsSetupPaymentPwd] = useState<boolean>(false)
  const [isShowWarning, setIsShowWarning] = useState<boolean>(false)
  const [typeSetupPwd, setTypeSetupPwd] = useState<string>("FORGOT")

  const { setMessage } = useMessageNotification()

  useEffect(() => {
    params?.get("status") === "forgot-password" && setIsOpenPaymentPwd(true)
  }, [params])

  const handleIsOpenPaymentPwd = () => {
    setIsOpenPaymentPwd(!isOpenPaymentPwd)
  }

  const handleIsOpenChangePaymentPwd = () => {
    setIsOpenChangePaymentPwd(!isOpenChangePaymentPwd)
  }

  const handleOpenForgotPaymentPwd = () => {
    setIsOpenForgotPaymentPwd(!isOpenForgotPaymentPwd)
  }

  const handleOpenSetupPaymentPwd = () => {
    setIsSetupPaymentPwd(!isSetupPaymentPwd)
  }

  const handleOpenNotification = () => {
    setIsOpenNotification(!isOpenNotification)
  }

  const handleIsShowWarning = () => {
    setIsShowWarning(!isShowWarning)
  }

  useEffect(() => {
    const vndBalance = customer?.find((c) => c.currency === Currency.VND)
    if (vndBalance?.walletPasscodeStatus == "UNINITIALIZED") {
      handleOpenNotification()
      setTypeSetupPwd("CREATE")
    }

    /* eslint-disable-next-line */
  }, [customer])

  return (
    <div className="flex flex-col h-full w-screen bg-gray_50 min-h-screen">
      <TitlePage title={"Tài khoản trả trước"} leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-[#1A1A1A] font-light"} onClick={() => router.back()} />} />
      <div className="pt-14 px-2 bg-gray_50">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <Avatar src="/profile/user-avatar-sm.svg" alt="" className="w-8" />
            <span>{profile?.name}</span>
          </div>
          <div>
            <FontAwesomeIcon
              icon={faLock}
              className="text-2xl"
              onClick={() => {
                customer?.[0]?.walletPasscodeStatus !== "UNINITIALIZED" ? handleIsOpenPaymentPwd() : handleOpenNotification()
              }}
            />
          </div>
        </div>
        <div>
          <div className="mt-4 text-gray_900 font-medium flex items-center text-sm">
            Số dư ví <FontAwesomeIcon icon={faRotateLeft} className="font-normal ml-1 text-xs" onClick={() => refetch()} />
          </div>
          <div className="rounded-xl bg-white p-2 mt-2">
            <div className="text-gray_900 text-xs">Mọi giao dịch của bạn được bảo mật theo tiêu chuẩn cao nhất</div>

            {isLoading ? (
              <div className="flex items-center justify-around mt-4">
                <div>
                  <Skeleton.Button active size="large" className="h-[46px]" />
                  <Skeleton.Button active size="large" className="h-[46px]" />
                </div>
                <div>
                  <Skeleton.Button active size="large" className="h-[46px] " />
                  <Skeleton.Button active size="large" className="h-[46px]" />
                </div>
              </div>
            ) : (
              <div className="flex justify-around items-start mt-4">
                {customer.length > 0 &&
                  customer?.map(({ currency, balance }, index) => (
                    <>
                      <div key={index} className="flex flex-col justify-center text-center">
                        <div className={`${currency === Currency.VND ? "text-primary" : "text-green_900"}`}>{get(currencyTitle, currency)}</div>
                        <div className="text-gray_900 font-medium mt-1">{formatCurrency(balance, currency as Currency).formattedAmount}</div>
                        {currency === Currency.CNH && (
                          <Button onClick={() => setMessage("Vui lòng dùng bản Web đế sử dụng chức năng này")} size="small" title="Nạp tiền" className="box-border !px-1 text-xs mt-2" />
                        )}
                      </div>
                      {customer.length - 1 !== index && <Divider className="bg-neutral_300 max-h-full h-[82px]" type="vertical" />}
                    </>
                  ))}
              </div>
            )}
            <div className="text-gray_700 text-center text-xs mt-4">Bạn vui lòng dùng phiên bản máy tính để nạp tiền Nhân dân tệ vào tài khoản!</div>
          </div>
        </div>

        {/* lich su giao dich */}
        <div>
          <div className="mt-4 text-gray_900 font-medium ">Lịch sử giao dịch</div>
          <div className="text-center">
            <div className="my-6">
              <img src="/history-transaction.png" className="w-14" alt="" />
            </div>
            <div className=" text-gray_600 text-xs">Tính năng đang phát triển trên thiết bị di động. Để xem lịch sử giao dịch bạn vui lòng dùng phiên bản máy tính!</div>
          </div>
        </div>
      </div>
      <DrawerNotification isOpen={isOpenNotification} handleOpenSetupPaymentPwd={handleOpenSetupPaymentPwd} handleOpenNotification={handleOpenNotification} />
      <DrawerPaymentPassword
        isOpen={isOpenPaymentPwd}
        handleIsOpenPaymentPwd={handleIsOpenPaymentPwd}
        handleIsOpenChangePaymentPwd={handleIsOpenChangePaymentPwd}
        handleOpenForgotPaymentPwd={handleOpenForgotPaymentPwd}
        handleIsShowWarning={handleIsShowWarning}
        isShowWarning={isShowWarning}
      />
      <DrawerSetupPaymentPassword
        isOpen={isSetupPaymentPwd}
        typeSetupPwd={typeSetupPwd}
        setTypeSetupPwd={setTypeSetupPwd}
        handleOpenNotification={handleOpenNotification}
        handleOpenSetupPaymentPwd={handleOpenSetupPaymentPwd}
      />
      <DrawerChangePaymentPassword isOpen={isOpenChangePaymentPwd} handleIsOpenPaymentPwd={handleIsOpenPaymentPwd} handleIsOpenChangePaymentPwd={handleIsOpenChangePaymentPwd} />
      <DrawerForgotPaymentPassword
        isOpen={isOpenForgotPaymentPwd}
        handleOpenSetupPaymentPwd={handleOpenSetupPaymentPwd}
        handleIsOpenPaymentPwd={handleIsOpenPaymentPwd}
        handleOpenForgotPaymentPwd={handleOpenForgotPaymentPwd}
      />
      <DrawerShowWarning handleIsShowWarning={handleIsShowWarning} isOpen={isShowWarning} />
    </div>
  )
}
