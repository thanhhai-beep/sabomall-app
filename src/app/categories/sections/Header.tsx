"use client"

import { useRouter } from "next/navigation"
import { FC } from "react"
import { faChevronLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface Props {
  title?: string
}

const Header: FC<Props> = ({ title }) => {
  const router = useRouter()
  return (
    <div className={"header-container p-2 fixed top-0 no-underline z-[100] left-0 right-0 bg-white"}>
      <div className="flex items-center text-center w-full" onClick={() => router.back()}>
        <FontAwesomeIcon icon={faChevronLeft} className="text-gray_900 text-base font-light" />
        {title && <div className="text-base font-semibold text-gray_900 text-center flex-1 pr-6">{title}</div>}
      </div>
    </div>
  )
}

export default Header
