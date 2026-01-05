"use client"

import React, { FC } from "react"
import { css } from "@emotion/css"
import { faChevronLeft } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IHeaderBackProps {
  title?: string
  urlBack?: string
}

const HeaderBack: FC<IHeaderBackProps> = ({ title, urlBack }) => {
  const handleBackPage = () => {
    window.location.href = urlBack ?? `/`
  }
  const bgGradient = css(`background: linear-gradient(181.25deg, #ffded3 1.07%, #ffffff 96.33%);`)
  return (
    <div className={"header-container p-2 sticky top-0 no-underline z-[100] left-0 right-0 " + bgGradient}>
      <div className="flex items-center text-center w-full" onClick={handleBackPage}>
        <FontAwesomeIcon icon={faChevronLeft} className="text-gray900 w-6 h-6 font-light" />
        {title && <div className="text-base font-semibold text-primary text-center flex-1 pr-6">{title}</div>}
      </div>
    </div>
  )
}

export default HeaderBack
