import { Button } from "antd"
import classNames from "classnames"
import React, { FC, useEffect, useMemo, useState } from "react"
import { useDebounceValue } from "usehooks-ts"
import { faXmark } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  onClick?: () => void
  title?: string
  children?: React.ReactNode
  className?: string
  buttonClassName?: string
  closeIcon?: React.ReactNode
  prefixIcon?: React.ReactNode
  closeable?: boolean
  type?: "primary" | "default" | "dashed" | "link" | "text"
  refParentHasScroll: React.RefObject<HTMLElement>
}

export const FloatButton: FC<Props> = ({
  onClick,
  title = "",
  children,
  closeable = true,
  className = "",
  prefixIcon,
  closeIcon,
  buttonClassName = "",
  type = "primary",
  refParentHasScroll,
}: Props) => {
  const [showFloatButton, setShowFloatButton] = useState<boolean | null>(true)
  const [lastScrollTop, setLastScrollTop] = useState(0)

  const [debounce] = useDebounceValue(showFloatButton, 300)

  const onClose = useMemo(() => {
    return () => {
      setShowFloatButton(null)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (refParentHasScroll.current && showFloatButton !== null) {
        // const scrollTopValue = refParentHasScroll.current.scrollTop
        const scrollTop = refParentHasScroll.current.scrollTop
        scrollTop > lastScrollTop ? setShowFloatButton(false) : setShowFloatButton(true)
        setLastScrollTop(scrollTop <= 0 ? 0 : scrollTop)
      }
    }

    const parentRef = refParentHasScroll.current
    if (parentRef && showFloatButton !== null) {
      parentRef.addEventListener("scroll", handleScroll)
    }

    return () => {
      if (parentRef && showFloatButton !== null) {
        parentRef.removeEventListener("scroll", handleScroll)
      }
    }
  }, [showFloatButton, refParentHasScroll, lastScrollTop])

  return (
    <>
      {debounce && (
        <div className={classNames("absolute bottom-10 left-0", className)} onClick={onClick}>
          {children || (
            <Button type={type} className={classNames("z-10 rounded-none flex gap-2 items-center px-2", buttonClassName)}>
              {prefixIcon}
              {title}
              {closeable && (
                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    onClose()
                  }}
                >
                  {closeIcon || <FontAwesomeIcon icon={faXmark} />}
                </div>
              )}
            </Button>
          )}
        </div>
      )}
    </>
  )
}
