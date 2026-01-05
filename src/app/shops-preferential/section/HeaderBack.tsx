"use client"

import { useRouter } from "next/navigation"
import { FC } from "react"
import { css } from "@emotion/css"
import { faChevronLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IHeaderBackProps {
  title?: string
}

const HeaderBack: FC<IHeaderBackProps> = ({ title }) => {
  const router = useRouter()
  const bgGradient = css(`background: linear-gradient(181.25deg, #ffded3 1.07%, #ffffff 96.33%);`)
  return (
    <div className={"header-container p-2 fixed top-0 no-underline z-[100] left-0 right-0 " + bgGradient}>
      <div className="flex items-center text-center w-full" onClick={() => router.back()}>
        <FontAwesomeIcon icon={faChevronLeft} className="text-gray_900 text-base font-light" />
        {title && <div className="text-base font-semibold text-primary text-center flex-1 pr-6">{title}</div>}
      </div>
    </div>
  )
}

export default HeaderBack
