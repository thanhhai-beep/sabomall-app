import classNames from "classnames"
import React, { PropsWithChildren, useState } from "react"
import { modalClosing, modalContent, modalOverlay } from "@component/DesignSystem/Basic/SlideUpModal/style"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface IProps extends PropsWithChildren {
  isOpen: boolean
  onCancel: () => void
  className?: string
  isPending?: boolean
  showXmark?: boolean
  xmarkClassName?: string
}

export const SlideUpModal: React.FC<IProps> = ({ isOpen, onCancel, children, className, isPending, showXmark = true, xmarkClassName }) => {
  const [isClosing, setIsClosing] = useState(false)

  const handleCancel = () => {
    setIsClosing(true)
    setTimeout(() => {
      onCancel()
      setIsClosing(false)
    }, 300)
  }

  return (
    <div>
      {isOpen && (
        <div className={classNames(modalOverlay)}>
          <div className={"h-full w-full bg-transparent"} onClick={() => handleCancel()}></div>
          <div className={classNames(modalContent, (isClosing || isPending) && modalClosing, className)}>
            {showXmark && <FontAwesomeIcon icon={faXmark} className={"absolute top-2 right-2 text-[19px] text-[#C0C0C0] " + xmarkClassName} onClick={() => handleCancel()} />}
            {children}
          </div>
        </div>
      )}
    </div>
  )
}
