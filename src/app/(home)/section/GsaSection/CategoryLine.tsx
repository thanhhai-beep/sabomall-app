import { Timeline } from "antd"
import { map } from "lodash"
import React, { useMemo } from "react"
import { TCategoryPartner } from "@/type/EIInformation"

type TCategoryLineProps = {
  data: TCategoryPartner[]
}

const CategoryLine: React.FC<TCategoryLineProps> = ({ data }) => {
  const list = useMemo(
    () =>
      map(data, (item) => ({
        dot: <div className="w-2 h-2 bg-gray_200 rounded-full"></div>,
        children: item.name,
      })),
    [data]
  )

  return (
    <Timeline
      className="[&_.ant-timeline-item-head]:w-fit [&_.ant-timeline-item-head]:h-fit [&_.ant-timeline-item-head]:p-0 [&_.ant-timeline-item-tail]:border-gray_200 text-left [&_.ant-timeline-item-last]:pb-0"
      items={list}
    />
  )
}

export default CategoryLine
