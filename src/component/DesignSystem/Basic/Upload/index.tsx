"use client"

import { Upload as UploadAnt, UploadProps } from "antd"
import classNames from "classnames"
import React, { FC } from "react"
import { css } from "@emotion/css"

type Props = {
  className?: string
  children?: React.ReactNode
  isHideShowSelect?: boolean
} & UploadProps

export const Upload: FC<Props> = (props) => {
  const style = css({
    ".ant-upload-list-item": {
      position: "relative",
      padding: "0px !important",
      borderRadius: "4px !important",
      border: "none !important",
      "::before": {
        width: "100%!important",
        height: "100%!important",
        borderRadius: "4px !important",
      },

      ".ant-upload-list-item-thumbnail img": {
        borderRadius: "4px !important",
      },
      ".ant-upload-list-item-actions": {
        button: {
          position: "absolute",
          backgroundColor: "unset !important",
          top: "-35px",
          right: "4px",
        },
      },
    },
    ".ant-upload.ant-upload-select": {
      display: props?.isHideShowSelect ? "none" : "",
      borderRadius: "6px !important",
      ":hover": {
        i: {
          color: `#f9471b !important`,
        },
      },
    },
  })

  return (
    <UploadAnt rootClassName={classNames(props.className, style)} {...props}>
      {props.children}
    </UploadAnt>
  )
}
