import Link from "next/link"
import { LOGO_GOKI, LOGO_SIMACA, LOGO_TRAVA } from "public/cart"
import { faChevronRight } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const BargainServices = () => {
  const data = [
    { image: LOGO_GOKI, title: "GOKI", bg: "#e8f1ec", link: "https://help.sabomall.com/gioi-thieu-doi-tac-dam-phan" },
    { image: LOGO_SIMACA, title: "SIMACA", bg: "#fcefec", link: "https://help.sabomall.com/gioi-thieu-doi-tac-dam-phan" },
    { image: LOGO_TRAVA, title: "TRAVA", bg: "#fef6ed", link: "https://help.sabomall.com/gioi-thieu-doi-tac-dam-phan" },
  ]
  return (
    <div>
      <div className="h-[1px] w-full bg-neutral_300" />

      <div className="p-2 bg-white flex flex-col gap-2 ">
        <div className="flex flex-row justify-between">
          <div className="text-sm font-semibold">Dịch vụ mặc cả</div>
          <Link rel="noopener noreferrer" target="_blank" href="https://help.sabomall.com/quy-dinh-chinh-sach/chinh-sach-dam-phan" className="text-xs font-normal text-blue_700">
            Xem chính sách mặc cả <FontAwesomeIcon icon={faChevronRight} />{" "}
          </Link>
        </div>
        <div className="text-xs text-gray_700">Chúng tôi sẽ chọn đối tác mặc cả giá phù hợp với đơn hàng</div>
        <div className=" flex flex-row  gap-2 overflow-x-auto no-scrollbar">
          {data.map((e) => {
            return (
              <Link href={e.link} key={e.title} rel="noopener noreferrer" target="_blank">
                <div className="w-[200px]  h-[64px] rounded-xl flex flex-row items-center gap-2 px-4" style={{ backgroundColor: e.bg }}>
                  <img src={e.image} className="w-[40px] h-[40px]" />
                  <div>{e.title}</div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
      <div className="h-[1px] w-full bg-neutral_300" />
    </div>
  )
}
