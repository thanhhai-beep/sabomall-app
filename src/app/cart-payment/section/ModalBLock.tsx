import { Modal } from "antd"
import React, { FC, useEffect, useState } from "react"

type Props = {
  isOpen: boolean
  timeRemaining: number
  onClose: () => void
}
export const ModalBLock: FC<Props> = ({ isOpen, onClose, timeRemaining }) => {
  function millisecondToCountdown(millis: number) {
    const seconds = Math.floor((millis / 1000) % 60)
    const minutes = Math.floor((millis / (1000 * 60)) % 60)
    const hours = Math.floor((millis / (1000 * 60 * 60)) % 24)

    return (hours > 0 ? hours.toString().padStart(2, "0") + ":" : "") + (minutes > 0 ? minutes.toString().padStart(2, "0") + ":" : "") + seconds.toString().padStart(2, "0")
  }
  const [time, setTime] = useState<string>(millisecondToCountdown(timeRemaining - new Date().getTime()))

  useEffect(() => {
    const interval = setInterval(() => {
      if (timeRemaining - new Date().getTime() <= 0) {
        clearInterval(interval)
        onClose()
      } else {
        setTime(millisecondToCountdown(timeRemaining - new Date().getTime()))
      }
    }, 1000)
    return () => {
      clearInterval(interval)
    }
  }, [timeRemaining, onClose])
  return (
    <Modal
      open={isOpen}
      title={null}
      footer={null}
      maskClosable={true}
      onCancel={() => {
        onClose()
      }}
      centered
      style={{ padding: "0px !important" }}
      width={400}
    >
      <div className="flex flex-col ">
        <div className="text-center text-[16px] font-semibold">Thông báo</div>
        <div className="text-center text-gray_900 text-sm mt-2">
          Bạn đã nhập sai quá số lần cho phép vui lòng thử lại sau <span className="text-green_400">({time})</span>
        </div>
        <div className="flex flex-row justify-center items-center gap-4 mt-4">
          <div
            onClick={() => {
              onClose()
            }}
            className={" w-full bg-primary text-[16px] text-white text-center h-[40px] leading-10 rounded-[8px]"}
          >
            Đồng ý{" "}
          </div>
        </div>
      </div>
    </Modal>
  )
}
