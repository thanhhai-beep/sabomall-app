import classNames from "classnames"
import { useRouter } from "next/navigation"
import { faChevronLeft } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const Header = ({ title, className = "bg-gray-50", onBack }: { title: string; className?: string; onBack?: () => void }) => {
  const router = useRouter()

  return (
    <div className={classNames("flex justify-center items-center h-[50px] fixed top-0 w-full  z-50", className)}>
      <FontAwesomeIcon
        icon={faChevronLeft}
        className=" text-gray_900 text-[19px] absolute left-4 top-0 bottom-0 my-auto"
        onClick={() => {
          if (onBack) {
            onBack()
          } else {
            router.back()
          }
        }}
      />
      <div className="text-base font-semibold text-gray_900">{title}</div>
    </div>
  )
}
