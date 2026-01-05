import { TCategoryPartner } from "@/type/EIInformation"
import { FC, MouseEvent } from 'react'
import { RightOutlined } from "@ant-design/icons"

type Props = {
  category: TCategoryPartner
  onClick?: () => void
  onExpand?: (e: MouseEvent<HTMLButtonElement>) => void
  isActive?: boolean
  isShowIcon?: boolean
}

export const CategoryItem: FC<Props> = ({ category, onClick, isActive, isShowIcon = true }) => {
  return (
    <li
      onClick={onClick}
      className={`relative flex line-clamp-1 justify-between items-center py-1 pl-3 rounded-md hover:bg-gray_50 cursor-pointer ${
        isActive && 'text-primary'
      }`}
    >
      {category.name}
      {isShowIcon && <RightOutlined className="text-gray_600 ml-5 px-2 text-[10px]"/>}
    </li>
  )
}
