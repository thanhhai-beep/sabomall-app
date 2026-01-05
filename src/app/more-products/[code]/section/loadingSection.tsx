import { Spin } from "antd"
import React from "react"
import { LoadingOutlined } from "@ant-design/icons"

export const LoadingSection = () => {
  return (
    <div className={"flex justify-center items-center w-screen h-screen"}>
      <Spin className={"mt-20"} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
    </div>
  )
}
