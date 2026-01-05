import React from "react"
import { Button } from "@/component/DesignSystem/Basic"

interface IBottomSectionProps {
  onApply: () => void
  count?: number
  disabled?: boolean
}

const BottomSection: React.FC<IBottomSectionProps> = ({ onApply, count, disabled }) => {
  return (
    <div className="fixed bottom-0 w-full bg-white shadow-[2px_4px_20px_0px_#00000033]">
      <div className="py-[10px] px-4 text-xs border-b-neutral_300">
        Đã áp dụng <span className="text-primary3">{count || 0}</span> mã giảm giá
      </div>
      <div className="pt-2 px-4 pb-4">
        <Button title="Sử dụng Voucher" className="h-[40px] w-full" onClick={onApply} disabled={disabled} />
      </div>
    </div>
  )
}

export default BottomSection
