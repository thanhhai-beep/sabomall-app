"use client"

import { FC, useEffect } from "react"
import Joyride, { BaseProps, BeaconRenderProps, CallBackProps, Step } from "react-joyride"

type Props = {
  open: boolean
  steps: Array<Step>
  /*
   *refComponentScrolling is the reference of the component that will be scrolled
   * */
  refComponentScrolling?: any
  callback?: (data: CallBackProps) => void
  setOpen?: (open: boolean) => void
} & BaseProps &
  Partial<BeaconRenderProps>

export const TourCustom: FC<Props> = ({ steps, setOpen, open, callback, refComponentScrolling, ...props }) => {
  useEffect(() => {
    if (open) {
      document.body.style.setProperty("overflow", "hidden")
      refComponentScrolling?.current?.style.setProperty("overflow", "hidden")
    }
  }, [refComponentScrolling, open])

  return (
    <Joyride
      callback={({ action, controlled, index, type, lifecycle, origin, size, step, status }) => {
        if (callback) {
          callback({ action, controlled, index, type, lifecycle, origin, size, step, status })
        }
        if (action === "close" || action === "skip" || action === "reset") {
          document.body.style.removeProperty("overflow")
          refComponentScrolling?.current?.style.removeProperty("overflow")
          setOpen?.(false)
        }
      }}
      run={open}
      steps={steps}
      locale={{
        back: "Quay lại",
        close: "Đã Hiểu",
        last: "Cuối cùng",
        next: "Tiếp theo",
        skip: "Bỏ qua",
      }}
      scrollToFirstStep
      disableCloseOnEsc
      hideCloseButton
      continuous
      scrollOffset={120}
      disableOverlayClose
      spotlightPadding={0}
      styles={{
        spotlight: {
          borderRadius: 8,
        },
        tooltip: {
          borderRadius: 8,
          padding: 8,
          width: 320,
        },
        tooltipContent: {
          padding: 0,
        },
        tooltipContainer: {
          textAlign: "left",
        },
        buttonNext: {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: 32,
          paddingRight: 16,
          paddingLeft: 16,
          outline: "none",
          backgroundColor: "#F9471B",
          borderRadius: 8,
          fontSize: 14,
        },
        buttonClose: {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: 32,
          paddingRight: 16,
          paddingLeft: 16,
          outline: "none",
          backgroundColor: "#F9471B",
          borderRadius: 8,
          fontSize: 14,
        },
      }}
      floaterProps={{
        styles: {
          floater: {
            padding: "12px",
          },
          arrow: {
            length: 12,
            spread: 13,
          },
        },
      }}
      {...props}
    />
  )
}
