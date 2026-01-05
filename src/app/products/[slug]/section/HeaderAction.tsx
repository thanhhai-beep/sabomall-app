import { Skeleton } from "antd"
import { isEmpty } from "lodash"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { RWebShare } from "react-web-share"
import { faCartShopping, faChevronLeft, faShareFromSquare } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IProductDetail } from "@/type/ProductDetail"
import { removeVietnameseAccents } from "@/util/Common"

type Props = {
  product: IProductDetail
}

export const HeaderAction: React.FC<Props> = ({ product }) => {
  const router = useRouter()
  const [changeBackground, setChangeBackground] = useState(false)
  const handleChangeBackground = () => {
    if (window.scrollY >= 80) {
      setChangeBackground(true)
    } else {
      setChangeBackground(false)
    }
  }

  useEffect(() => {
    handleChangeBackground()
    window.addEventListener("scroll", handleChangeBackground)
    return () => {
      window.removeEventListener("scroll", handleChangeBackground)
    }
  }, [])

  return (
    <>
      {isEmpty(product) ? (
        <Skeleton />
      ) : (
        <header
          className={`flex items-center justify-between fixed top-0 left-0 w-full py-2 z-[1000] transition-bg duration-500 ease-in ${changeBackground ? "transition bg-white" : "border-transparent"}`}
        >
          <div onClick={() => router.back()} className={`ml-2 rounded-full p-2 flex items-center justify-center ${changeBackground ? "text-gray_900 " : "bg-[#00000033] text-white"}`}>
            <FontAwesomeIcon icon={faChevronLeft} className="w-[22px] h-auto aspect-square " />
          </div>
          <div className="flex items-center justify-between pr-2">
            <Link
              href="/cart"
              prefetch={false}
              className={`rounded-full ml-2 p-2 ${changeBackground ? "text-gray_900" : "bg-[#00000033] text-white"} flex items-center justify-center  h-auto   top-0 cursor-pointer`}
            >
              <FontAwesomeIcon icon={faCartShopping} className="w-[22px] h-auto aspect-square" />
            </Link>
            <RWebShare
              data={{
                url: process.env.NEXT_PUBLIC_WEB_URL + `/products/${encodeURIComponent(removeVietnameseAccents(product.name))}-u.${product?.oid}?utm_campaign=sbm-connect&utm_source=sapo`,
                title: `${product?.name} | Sabomall`,
              }}
            >
              <div className={`flex items-center justify-center h-auto  top-0 cursor-pointer rounded-full ml-2 p-2 ${changeBackground ? "text-gray_900" : "bg-[#00000033] text-white"}`}>
                <FontAwesomeIcon icon={faShareFromSquare} className="w-[22px] h-auto aspect-square" />
              </div>
            </RWebShare>
          </div>
        </header>
      )}
    </>
  )
}
