import React from "react"
import { Button } from "@/component/DesignSystem/Basic"

type TBottomResetProps = {
  onReset: () => void
  onApply: () => void
}

const BottomReset: React.FC<TBottomResetProps> = ({ onReset, onApply }) => {
  return (
    <div className="p-4 border-t border-t-neutral_300 fixed bottom-0 bg-white left-0 w-full">
      <div className="flex items-center justify-center gap-2">
        <Button title="Đặt lại" variant="text" onClick={onReset} className="flex-1" size="large" />
        <Button title="Xác nhận" type="primary" onClick={onApply} className="flex-1" size="large" />
      </div>
    </div>
  )
}

export default BottomReset
