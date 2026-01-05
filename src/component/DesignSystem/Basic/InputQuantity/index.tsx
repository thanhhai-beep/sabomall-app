"use client"

import { ConfigProvider, InputNumber, InputNumberProps } from "antd"
import classNames from "classnames"
import { FC, useCallback, useMemo } from "react"
import { css } from "@emotion/css"
import { faMinus, faPlus } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  className?: string
  value?: number
  maxValue?: number
  setValue?: (value: number | undefined) => void
  disabled?: boolean
  propType?: string
  onBlurs?: () => void
  setMessage?: (text: string) => void
  size?: "large" | "middle" | "small"
  batchSize?: number
} & InputNumberProps

export const InputQuantity: FC<Props> = ({ className = "", value, setValue, disabled, maxValue, propType, onBlurs, setMessage, size = "middle", batchSize = 1, ...props }) => {
  const newBatchSize = useMemo(() => batchSize || 1, [batchSize])
  const checkIsMultiples = useMemo(() => value! % newBatchSize === 0, [newBatchSize, value])
  const onDecrease = useCallback(() => {
    if (value && value > 0) {
      const quantity = value - newBatchSize
      if (checkIsMultiples) {
        setValue?.(quantity)
      } else {
        return setValue?.((value < newBatchSize ? quantity : value) - (quantity % newBatchSize))
      }
    } else {
      if (setMessage) {
        setMessage("Số lượng sản phẩm không thể nhỏ hơn 0")
        setTimeout(() => {
          setMessage("")
        }, 1000)
      }
      setValue?.(0)
    }
  }, [newBatchSize, checkIsMultiples, setMessage, setValue, value])

  const onIncrease = useCallback(() => {
    if (value) {
      if (value < maxValue!) {
        const quantity = value + newBatchSize
        if (checkIsMultiples) {
          setValue?.(quantity < maxValue! ? quantity : maxValue!)
        } else {
          return setValue?.(quantity - (quantity % newBatchSize))
        }
      } else {
        if (setMessage) {
          setValue?.(maxValue)
          setMessage(`Số lượng sản phẩm không thể lớn hơn ${maxValue}`)
          setTimeout(() => {
            setMessage("")
          }, 1000)
        }
      }
    } else {
      setValue?.(newBatchSize)
    }
  }, [newBatchSize, checkIsMultiples, value, maxValue, setValue, setMessage])

  const inputClassName = css({
    "input.ant-input-number-input": {
      textAlign: "center",
    },
  })

  return (
    <ConfigProvider
      theme={{
        components: {
          InputNumber: {
            addonBg: "transparent",
            activeBorderColor: "#f9471b",
            paddingInline: 6,
            handleFontSize: 4,
            paddingBlock: 5,
          },
        },
      }}
    >
      <InputNumber
        addonBefore={
          <div
            onClick={() => !disabled && onDecrease()}
            className={`flex items-center justify-center p-2 ${(!disabled && value! > 1 && propType !== "product-detail") || (value! > 0 && !disabled) ? "cursor-pointer" : "cursor-not-allowed"} `}
          >
            <FontAwesomeIcon
              icon={faMinus}
              className={classNames("fa-regular fa-minus", (!disabled && value! > 0 && propType !== "product-detail") || (value! > 0 && !disabled) ? "" : "text-neutral_300")}
            />
          </div>
        }
        className={classNames("input_quantity rounded shadow-none items-center text-center w-[72px] h-[30px] ", inputClassName, className)}
        disabled={disabled}
        onBlur={() => {
          onBlurs?.()
        }}
        size={size}
        controls={false}
        value={value}
        // max={maxValue}
        {...props}
        addonAfter={
          <div onClick={() => !disabled && onIncrease()} className={`flex items-center justify-center p-2  ${!disabled && value! < maxValue! ? "cursor-pointer" : "cursor-not-allowed"}`}>
            <FontAwesomeIcon icon={faPlus} className={classNames("fa-regular fa-plus", !disabled && value! < maxValue! ? "" : "text-neutral_300")} />
          </div>
        }
        type="number"
        pattern="[0-9]*"
      />
    </ConfigProvider>
  )
}
