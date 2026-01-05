import CategoryList from "./CategoryList"
import React from "react"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { TCategoryPartner } from "@/type/EIInformation"

type TCategoryDrawerProps = {
  onCloseDrawer: (value?: TCategoryPartner[]) => void
  categorySelected: TCategoryPartner[]
  categoryDefault?: TCategoryPartner
}

const CategoryDrawer: React.FC<TCategoryDrawerProps> = ({ onCloseDrawer, categorySelected, categoryDefault }) => {
  return (
    <Drawer
      title={<span className="text-base font-medium">Bộ lọc</span>}
      placement="bottom"
      showCloseIcon
      onClose={() => {
        onCloseDrawer(categorySelected)
      }}
    >
      <CategoryList onCloseDrawer={onCloseDrawer} categorySelectedList={categorySelected} categoryDefault={categoryDefault} />
    </Drawer>
  )
}

export default CategoryDrawer
