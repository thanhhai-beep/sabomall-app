"use client"

import { FunctionUserSection } from "../section/FunctionUserSection"
import { Drawer } from "antd"
import { get } from "lodash"
import React, {  useState } from "react"
import { ContactSection } from "@app/profile/section/ContactSection"
import { OrderSection } from "@app/profile/section/OrderSection"
import { Link } from "@component/Link"
// import { appConfig } from "@config/app"
import { faChevronLeft, faChevronRight, faCog } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
// import { removeCookie } from "@util/Cookie"
import { localStore } from "@/util/LocalStore"
// import { onLogout } from "@/util/OpenId"

export const ProfileContainer = () => {
  const [openSetting, setOpenSetting] = useState(false)
  const profile = localStore.getJson("loggedUser")

  // const handleLogout = useCallback(() => {
  //   // removeCookie("accessToken")
  //   // removeCookie("m1AccessToken")
  //   // removeCookie("loggedUser")
  //   // localStore.removeItem("loggedUser")
  //   // localStore.removeItem("accessToken")
  //   // localStore.removeItem("m1AccessToken")
  //   // localStore.removeItem("isPolicy")

  //   // window.location.href = appConfig.logoutRootUrl as string
  //   onLogout()
  // }, [])

  return (
    <div className={"p-2"}>
      <div className={"flex items-center justify-between mb-2 p-2"}>
        <span className={"flex gap-2 items-center text-[16px]"}>
          <img src={"/profile/user-avatar-sm.svg"} /> {get(profile, "name")}
        </span>
        <FontAwesomeIcon onClick={() => setOpenSetting(true)} icon={faCog} className={"text-gray-600 text-[19px]"} />
      </div>

      <div className="bg-white rounded-[8px] mb-2 p-2">
        <div className={"flex justify-between"}>
          <div className={"text-[14px]"}>Đơn hàng</div>
          <div className={"text-gray_300 text-[12px]"}>
            <Link href={"/orders?statuses=NEW"} className={"no-underline text-gray_300"}>
              Quản lý đơn hàng <FontAwesomeIcon icon={faChevronRight} />
            </Link>
          </div>
        </div>

        <div className={"mt-[16px]"}>
          <OrderSection logged={true} />
        </div>
      </div>
      <div className="mt-2">
        <ContactSection />
      </div>
      <div className="mt-2">
        <FunctionUserSection />
      </div>

      <Drawer
        title="Cài đặt"
        placement={"right"}
        closable={true}
        closeIcon={<FontAwesomeIcon icon={faChevronLeft} />}
        onClose={() => setOpenSetting(false)}
        open={openSetting}
        key={"setting-options"}
        className={"bg-[#F6F6F6]"}
        styles={{
          body: {
            padding: 0,
          },
        }}
      >
        <div className={"flex flex-col bg-white p-2"}>
          {/* <Link href={"/"} className={"text-[14px] text-gray_900 no-underline block py-[16px]"} style={{ borderBottom: "1px solid #EBEBEB" }}>
            Thông tin tài khoản
          </Link> */}
          <Link prefetch={false} href={"/address"} className={"text-[14px] text-gray_900 no-underline block py-[16px]"} style={{ borderBottom: "1px solid #EBEBEB" }}>
            Sổ địa chỉ
          </Link>
          <Link href={"/prepaid-account/history"} className={"text-[14px] text-gray_900 no-underline block py-[16px]"} style={{ borderBottom: "1px solid #EBEBEB" }}>
            Tài khoản trả trước
          </Link>
          <a
            href={"https://help.sabomall.com/quy-dinh-chinh-sach/chinh-sach-bao-mat"}
            className={"text-[14px] text-gray_900 no-underline block py-[16px]"}
            style={{ borderBottom: "1px solid #EBEBEB" }}
          >
            Chính sách & bảo mật
          </a>
          <a
            href={"https://help.sabomall.com/dieu-khoan-giao-dich-qua-san-sabomall"}
            className={"text-[14px] text-gray_900 no-underline block py-[16px]"}
            style={{ borderBottom: "1px solid #EBEBEB" }}
          >
            Điều khoản & giao dịch
          </a>

          <a href={"https://help.sabomall.com/"} className={"text-[14px] text-gray_900 no-underline block py-[16px]"}>
            Trung tâm hỗ trợ
          </a>
        </div>

        {/* <div onClick={handleLogout} className="bg-white text-red_700 p-3 mt-[16px] text-center">
          Đăng xuất
        </div> */}
      </Drawer>
    </div>
  )
}
