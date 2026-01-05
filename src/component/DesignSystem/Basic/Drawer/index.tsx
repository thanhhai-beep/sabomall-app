import { Drawer as BaseDrawer, DrawerProps } from "antd"
import classNames from "classnames"
import { omit } from "lodash"
import React, { PropsWithChildren } from "react"
import { drawerStyle } from "@component/DesignSystem/Basic/Drawer/style"
import { faClose } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface Props extends PropsWithChildren, DrawerProps {
  showCloseIcon?: boolean
  closeIconClassName?: string
  boxClassName?: string
}
export const Drawer = (props: Props) => {
  const handleClose = (e: any) => {
    props?.onClose?.(e)
  }

  return (
    <BaseDrawer
      rootClassName={classNames(drawerStyle, props?.rootClassName)}
      open={true}
      title={null}
      footer={null}
      closeIcon={null}
      height={"auto"}
      destroyOnClose={true}
      onClose={handleClose}
      {...omit(props, ["rootClassName", "onClose", "showCloseIcon", "title"])}
    >
      <div className={classNames("text-center relative", props?.boxClassName)}>
        {props.title}
        {props?.showCloseIcon && <FontAwesomeIcon onClick={(e) => handleClose(e)} className={classNames("absolute top-[5px] right-[10px]", props.closeIconClassName)} icon={faClose} />}
        {props.children}
      </div>
    </BaseDrawer>
  )
}
