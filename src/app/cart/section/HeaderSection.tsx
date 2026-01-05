import React, { FC } from "react"

type Props = {
  totalSkuSelect: number
  deleteSkus: () => void
}
export const HeaderSection: FC<Props> = ({ totalSkuSelect, deleteSkus }) => {
  return (
    <div className="h-12 bg-gradient-to-r from-[#FF4000]  to-[#FF7500] flex items-center justify-between px-4 fixed top-0 left-0 w-full z-50">
      <div className="flex flex-row justify-between w-full  items-center">
        <div className="text-base text-white font-medium select-none">Giỏ hàng</div>
        {totalSkuSelect > 0 && (
          <div
            className="text-xs text-white font-normal"
            onClick={() => {
              if (totalSkuSelect > 0) {
                deleteSkus()
              }
            }}
          >
            Xóa
          </div>
        )}
      </div>
    </div>
  )
}
