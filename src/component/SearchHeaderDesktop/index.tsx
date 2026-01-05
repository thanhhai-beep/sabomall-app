"use client"

import { Button, Dropdown, Image, Input, message, Space, Tooltip, Upload, UploadFile } from "antd"
import type { MenuProps } from "antd"
import { get, trim } from "lodash"
import { useCookies } from "next-client-cookies"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import queryString from "query-string"
import { useCallback, useEffect, useState } from "react"
import Resizer from "react-image-file-resizer"
import { UploadApi } from "@/api/Client/UploadImage"
import { getIdDetail1688, getUrlFromString, is1688ShortLink, windowCenter } from "@/util/help"
import { faLeftFromBracket } from "@fortawesome/pro-solid-svg-icons"
import { RequestQuote } from "../RequestQuote"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCircleUser, faUser } from "@fortawesome/pro-regular-svg-icons"
import { DownOutlined } from "@ant-design/icons"
import cookie from "js-cookie"
import { appConfig } from "@/config/app"
import { faClipboardList, faFileExclamation, faListCheck, faUserGroup } from "@fortawesome/pro-light-svg-icons"

export const SearchHeaderDesktop = (props: { serverGetUrl?: (str: string) => Promise<any>; logged?: boolean }) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [textSearch, setTextSearch] = useState<string>("")
  const [focusSearch, setFocusSearch] = useState(false)
  const cookies = useCookies()
  const [histories, setHistories] = useState<string[]>([])
  const acceptImage = ["image/jpg", "image/jpeg", "image/png", "image/gif", "image/webp"]
  const profile = JSON.parse(localStorage.getItem("loggedUser") || "null")
  const [requestQuote, setRequestQuote] = useState(false)

  useEffect(() => {
    if (searchParams.get("keyword")) setTextSearch(searchParams.get("keyword") || "")
  }, [searchParams])

  useEffect(() => {
    const h = JSON.parse(cookies?.get("historySearch") || "[]")
    if (h) {
      setHistories(h)
    }
  }, [cookies])

  useEffect(() => {
    if (fileList.length) {
      const formData = new FormData()
      if (Array.isArray(fileList)) {
        for (const file of fileList) {
          formData.append("file", new Blob([file as any]), file.name)
        }
      } else return
      message.open({
        key: "updatable",
        type: "loading",
        content: "Đang tải ảnh...",
        duration: 0,
        icon: <i className="fa-solid fa-spinner-third text-primary animate-spin mr-1" />,
      })
      UploadApi.uploadImage(formData)
        .then((res) => {
          const data = res?.data
          router.push("/search/image-search?imageId=" + data.imageId)
        })
        .catch(() => {
          message.error("Upload ảnh thất bại!")
        })
        .finally(() => {
          setFileList([])
          message.destroy()
        })
    }
    // eslint-disable-next-line
  }, [fileList])

  const getExtensionFile = (name?: string) => {
    if (typeof name === "string") {
      const parts = name.split(".")
      const lastValue = parts[parts.length - 1]

      return lastValue
    }
    return name
  }

  const beforeUpload = async (file: any) => {
    const isExtensionFile = acceptImage.includes(file?.type || getExtensionFile(file?.name)?.toLocaleLowerCase() || "")
    if (!isExtensionFile) {
      message.error(`Vui lòng sử dụng đúng định dạng hình ảnh (JPEG, JPG, PNG, GIF, WebP) để tìm kiếm !`, 5)
      file.status = "error"
      return false
    }
    if (file.size > 5 * 1024 * 1024) {
      message.error(`Kích thước ảnh không được vượt quá 5MB!`, 5)
      file.status = "error"
      return false
    }
    let image = file
    if (file?.type !== "image/gif") image = await resizeFile(file)
    setFileList([image as UploadFile])
    return true
  }

  const resizeFile = (file: Blob) =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          resolve(uri)
        },
        "file"
      )
    })

  const propsUpload: any = {
    name: "file",
    accept: "image/jpg, image/jpeg, image/png, image/gif, image/webp",
    multiple: false,
    showUploadList: false,
    fileList,
    action: undefined,
    beforeUpload: beforeUpload,
  }

  const handleChangeText = (e: any) => {
    setTextSearch(e?.target?.value || "")
  }

  const handleSearch = async () => {
    if (!trim(textSearch)) {
      alert("Vui lòng nhập từ khóa")
      return
    }
    const str = getUrlFromString(textSearch)
    if (str) {
      if (is1688ShortLink(str)) {
        // alert('Đúng định dạng chi tiết 1688 short link');
        if (props.serverGetUrl) {
          const data = await props.serverGetUrl(str)
          const idPart = data.split(".html")[0]

          const idParts = idPart.split("?id=")

          if (idParts.length == 1) {
            const valueUrl = queryString.parse(idParts[0])["wireless1688://ma.m.1688.com/plugin?url"]
            if (!valueUrl) {
              alert("không tìm thấy id sản phẩm")
              return
            } else {
              const id = getIdDetail1688(valueUrl.toString())
              if (id) {
                windowCenter({
                  url: appConfig.webUrl + "/products/detail-u." + id,
                  title: 'Sabomall',
                  w: window.innerWidth - 400,
                  h: window.innerHeight - 100
                })
                // router.push("/products/detail-u." + id)
                return
              } else {
                alert("không tìm thấy id sản phẩm")
                return
              }
            }
          }
          const id = idParts[idParts.length - 1]
          if (!id) {
            alert("không tìm thấy id sản phẩm")
            return
          }
          windowCenter({
            url: appConfig.webUrl + "/products/detail-u." + id,
            title: 'Sabomall',
            w: window.innerWidth - 400,
            h: window.innerHeight - 100
          })
          // router.push("/products/detail-u." + id)
          return
        }
        return
      } else {
        windowCenter({
            url: appConfig.webUrl + "/products/detail-u." + getIdDetail1688(str),
            title: 'Sabomall',
            w: window.innerWidth - 400,
            h: window.innerHeight - 100
          })
        // router.push("/products/detail-u." + getIdDetail1688(str))
        return
      }
    }
    const newS = histories.filter((f: string) => f != textSearch)
    newS.unshift(textSearch)
    cookies.set("historySearch", JSON.stringify(newS.filter((_, i: number) => i < 10)), { domain: ".sabomall.com", path: "/", sameSite: "None", secure: true })
    setHistories(newS.filter((_, i: number) => i < 10))
    window.location.href = "/search/offer-search?" + queryString.stringify({ keyword: textSearch })
  }
  const handleLogout = useCallback(() => {
    const token = cookie.get('accessToken');
    const sbmVerify = cookie.get('sbmVerify');
    windowCenter({
      url: `${appConfig.appUrl}/confirm-logout?token=${token}&code=${sbmVerify}`,
      title: 'Đăng xuất',
      w: 520,
      h: 570
    })
  }, [])

  const handleOpenPopup = (url: string) => {
    windowCenter({
      url: appConfig.webUrl + url,
      title: 'Sabomall',
      w: window.innerWidth - 400,
      h: window.innerHeight - 100
    })
  }

  const items: MenuProps["items"] = [
    {
      label: (
        <div className="flex text-sm leading-5 text-gray_700 relative">
          <a onClick={() => handleOpenPopup("/profile-user")} className="absolute top-0 left-0 w-full h-full z-10"></a>
          <FontAwesomeIcon icon={faUser} className="mt-1 font-hover" />
          <span className="ml-3 text-label-hover">Thông tin cá nhân</span>
        </div>
      ),
      key: "profile",
    },
    {
      type: 'divider'
    },
    {
      label: (
        <div className="flex text-sm leading-5 text-gray_700 relative">
          <a onClick={() => handleOpenPopup("/orders?statuses=new")} className="absolute top-0 left-0 w-full h-full z-10"></a>
          <FontAwesomeIcon icon={faClipboardList} className="mt-1 font-hover" />
          <span className="ml-3 text-label-hover">Quản lý đơn hàng</span>
        </div>
      ),
      key: "order",
    },
    {
      label: (
        <div className="flex text-sm leading-5 text-gray_700 relative">
          <a onClick={() => handleOpenPopup("/tickets?publicStates=PROCESSING")} className="absolute top-0 left-0 w-full h-full z-10"></a>
          <FontAwesomeIcon icon={faFileExclamation} className="mt-1 font-hover" />
          <span className="ml-3 text-label-hover">Quản lý khiếu nại</span>
        </div>
      ),
      key: "complain",
    },
    {
      label: (
        <div className="flex text-sm leading-5 text-gray_700 relative">
          <a onClick={() => handleOpenPopup("/lieferschein")} className="absolute top-0 left-0 w-full h-full z-10"></a>
          <FontAwesomeIcon icon={faListCheck} className="mt-1 font-hover" />
          <span className="ml-3 text-label-hover">Quản lý phiếu giao</span>
        </div>
      ),
      key: "delivery",
    },
    {
      type: 'divider'
    },
    {
      label: (
        <div className="flex text-sm items-center leading-5 text-gray_700 relative">
          <a onClick={() => handleOpenPopup("/clans")} className="absolute top-0 left-0 w-full h-full z-10"></a>
          <FontAwesomeIcon icon={faUserGroup} className="mt-1 font-hover" />
          <span className="ml-3 text-label-hover">Phường</span> 
          <Button className="bg-[rgb(249,71,27)] text-white rounded-lg px-2.5 ml-3 text-xs leading-[22px] cursor-pointer">Mới ra mắt</Button>
        </div>
      ),
      key: "war",
    },
    {
      type: 'divider'
    },
    {
      label: (
        <div className="flex text-sm leading-5 text-gray_700 relative">
          <a onClick={handleLogout} className="absolute top-0 left-0 w-full h-full z-10"></a>
          <FontAwesomeIcon icon={faLeftFromBracket} className="mt-1 font-hover" />
          <span className="ml-3 text-label-hover">Đăng xuất</span>
        </div>
      ),
      key: "logout",
    },
  ]

  const handleLogin = () => {
    router.push("/login")
    // onSignIn()
  }

  return (
    <div className="bg-white hidden md:block">
      <div className="mx-auto px-[15px] max-w-[1200px]">
        <div className="md:flex items-center pt-4 pb-3">
          <div className="text-center">
            <Link href="/">
              <Image src="/sabo-connect-2.png" alt="sabomall" className="md:hidden w-[50px] object-cover" preview={false} />
              <Image src="/sabo-connect.png" alt="sabomall" className="hidden md:block w-[200px] object-cover" preview={false} />
            </Link>
          </div>
          <div className="flex items-center grow md:ml-10">
            <div className="grow relative group">
              <Space.Compact className="w-full">
                <Input
                  className="border-[rgb(249,71,27)] border-[2px]"
                  value={textSearch}
                  onFocus={() => setFocusSearch(true)}
                  onBlur={() => setFocusSearch(false)}
                  onChange={handleChangeText}
                  onPressEnter={handleSearch}
                  placeholder="Nhập từ khoá hoặc link sản phẩm trên 1688 để tìm kiếm"
                />
                <Button
                  onClick={handleSearch}
                  icon={<i className="fa-regular fa-magnifying-glass"></i>}
                  className="text-white font-medium text-[17px] w-[132px] h-[46px] border-[rgb(249,71,27)] bg-[linear-gradient(90deg,#F50_0%,#F8612E_100%)] hover:!bg-[linear-gradient(90deg,rgba(255,85,0,1.00)_0%,rgba(235,123,86,1.00)_100%)] hover:!text-white"
                >
                  Tìm kiếm
                </Button>
              </Space.Compact>
              {focusSearch && (
                <p className="absolute w-full top-[calc(100%+12px)] bg-white rounded z-10 m-0 border-[1px] border-[rgb(249,71,27)] p-4">
                  Vui lòng sử dụng tiếng Việt có dấu để tối ưu kết quả tìm kiếm
                </p>
              )}
            </div>
            <div className="ml-4">
              <Upload {...propsUpload} className="h-[46px]">
                <Tooltip title="Kéo ảnh vào đây hoặc nhấp chuột để tải ảnh lên" color="white" overlayInnerStyle={{ color: "rgb(125, 126, 126)", textAlign: "center" }}>
                  <Button className="h-[46px] !bg-neutral-100 border-none text-gray-600 text-md hover:!text-black">
                    <i className="fa-regular fa-camera"></i>
                    <span className="!hidden md:!inline ml-2">Tìm bằng ảnh</span>
                  </Button>
                </Tooltip>
              </Upload>
            </div>
            <div className="ml-4">
              {profile ? (
                <>
                  <Dropdown menu={{ items }} trigger={["click"]}>
                    <a onClick={(e) => e.preventDefault()} className="flex items-center">
                      <img src={"/profile/user-avatar-sm.svg"} className="mr-2" />
                      <Space>
                        <span>{get(profile, "username") || get(profile, "preferred_username")}</span>
                        <DownOutlined />
                      </Space>
                    </a>
                  </Dropdown>
                </>
              ) : (
                <Button className="h-[46px] border-none flex flex-col items-center"
                  onClick={handleLogin}>
                  <FontAwesomeIcon icon={faCircleUser} className="text-[20px]" />
                  Tài khoản
                </Button>
              )}
            </div>
          </div>
        </div>
        <div className="pb-4 text-center">
          <p className="mb-2 mt-0 text-sm">Hàng triệu sản phẩm đang chờ bạn khám phá, hãy bắt đầu tìm kiếm ngay <br /> hoặc nhận báo giá miễn phí!</p>
          <Button type="primary" onClick={() => setRequestQuote(pre => !pre)}>Yêu cầu báo giá</Button>
        </div>
      </div>
      <RequestQuote visible={requestQuote} onCloseModal={() => setRequestQuote(false)} />
    </div>
  )
}
