import classNames from "classnames"
import React, { PropsWithChildren, useState } from "react"
import styled from "styled-components"

export interface FloatLabelProps extends PropsWithChildren {
  className?: string
  label?: string
  value?: string
}

const FloatLabelBase = (props: FloatLabelProps) => {
  const [focus, setFocus] = useState(false)
  const { children, label, value } = props

  const labelClass = focus || (value && value.length !== 0) ? "label label-float" : "label"

  return (
    <div className={classNames("float-label", props?.className)} onBlur={() => setFocus(false)} onFocus={() => setFocus(true)}>
      {children}
      <label className={labelClass}>{label}</label>
    </div>
  )
}

export const FloatLabel = styled(FloatLabelBase)`
  position: relative;
  margin-bottom: 12px;

  .label {
    font-size: 14px;
    font-weight: normal;
    position: absolute;
    pointer-events: none;
    left: 12px;
    top: 12px;
    transition: 0.2s ease all;
    color: #7d7e7e;
  }

  .label-float {
    top: -7px;
    font-size: 12px;
    background-color: #fff;
    padding: 0 3px;
  }
`
