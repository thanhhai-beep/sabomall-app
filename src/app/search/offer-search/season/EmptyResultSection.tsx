import { Button } from "antd"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ModalReport } from "@app/search/section/ModalReport"
import { faCommentPen } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  isLogged?: boolean
}

export const EmptySeason = ({ isLogged }: Props) => {
  const [showModalReport, setShowModalReport] = useState(false)
  const router = useRouter()

  return (
    <div className="min-h-[50vh] max-h-screen overflow-hidden items-center container mx-auto max-w-[800px] pt-[110px]">
      <div className="md:flex items-center md:py-10">
        <div className="basis-1/2 flex flex-row justify-center mt-6 md:mt-0">
          <Image width={130} height={120} src={"/img/cart_empty.png"} className="object-contain" alt={""} />
        </div>
        <div className="basis-1/2">
          <p className="font-medium text-[16px] mt-0 mb-2 pl-4">Không tìm thấy sản phẩm liên quan</p>
          <ol className={"gap-1 text-xs text-gray_700 px-4 pl-8 w-full font-normal"}>
            <li>Vui lòng sử dụng tiếng Việt có dấu để có kết quả tìm kiếm tốt nhất</li>
            <li>
              Nếu bạn ko tìm được sản phẩm mong muốn, bạn có thể tìm kiếm và thêm giỏ hàng trực tiếp từ 1688 bằng{" "}
              <Link
                className={"no-underline text-blue_700"}
                target={"_blank"}
                href={"https://chromewebstore.google.com/detail/c%C3%B4ng-c%E1%BB%A5-mua-h%C3%A0ng-sabomall/ggfbnokkgmbogfddacambpdajihbjmki?spm=fxg_4437992.offer-search.0.0.4585669bv3kejx&pli=1"}
              >
                công cụ đặt hàng
              </Link>
            </li>
          </ol>
        </div>
      </div>
      {isLogged && (
        <div className="flex flex-row justify-center mt-3 w-full px-4">
          <Button
            type={"primary"}
            className={"!h-9 border-none w-full !text-primary !bg-[#FFEAE3] flex items-center justify-center max-w-[700px]"}
            icon={<FontAwesomeIcon icon={faCommentPen} className={"h-5 w-5"} />}
            onClick={() => setShowModalReport(true)}
          >
            Đánh giá kết quả tìm kiếm
          </Button>
        </div>
      )}
      <div className="flex flex-row justify-center mt-3 w-full px-4">
        <div onClick={() => router.back()} className="no-underline w-full flex flex-row justify-center items-center px-[70px] py-[10px] rounded-lg bg-white max-w-[200px]">
          <div className="text-gray_900 font-normal ">Quay lại</div>
        </div>
      </div>
      {isLogged && <ModalReport open={showModalReport} onCancel={() => setShowModalReport(false)} />}
    </div>
  )
}
