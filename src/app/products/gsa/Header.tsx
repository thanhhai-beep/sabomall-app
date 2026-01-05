import classNames from "classnames"
import { useRouter } from "next/navigation"
import { faChevronLeft } from "@fortawesome/pro-light-svg-icons"
import { faFilter } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type THeader = {
  title: string
  className?: string
  onBack?: () => void
  onFilter?: () => void
  hasFilter?: boolean
}

export const Header = ({ title, className = "bg-gray-50", onBack, onFilter, hasFilter }: THeader) => {
  const router = useRouter()

  return (
    <div className={classNames("flex justify-between items-center h-[50px] fixed top-0 w-full z-50 bg-white", className)}>
      <FontAwesomeIcon
        icon={faChevronLeft}
        className=" text-gray_900 text-[19px] pl-4 my-auto"
        onClick={() => {
          if (onBack) {
            onBack()
          } else {
            router.back()
          }
        }}
      />
      <div className="text-base font-semibold text-gray_900">{title}</div>
      <div className={classNames("relative", hasFilter && "before:absolute before:w-2 before:h-2 before:bg-[#FF40004D] md:before:bg-transparent before:-top-0.5 before:right-1.5 before:rounded-full")}>
        <FontAwesomeIcon icon={faFilter} className={classNames("text-gray_900 pr-2 text-lg relative md:hidden", hasFilter && "text-primary")} onClick={onFilter} />
      </div>
    </div>
  )
}
