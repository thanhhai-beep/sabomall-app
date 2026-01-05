import classNames from "classnames"
import { FC, ReactNode } from "react"
import { faCircleInfo } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const WarningAlert: FC<{ children: ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <div className={classNames("flex px-3 py-1.5 border border-yellow_700 rounded-lg bg-yellow_700/10 gap-3 items-center justify-center", className)}>
      <FontAwesomeIcon icon={faCircleInfo} className="text-yellow_700" />
      <span className="text-gray_700 text-xs">{children}</span>
    </div>
  )
}
