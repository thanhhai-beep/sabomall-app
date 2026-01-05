import { Select } from "antd"
import styled from "styled-components"
import { InputText } from "@component/DesignSystem/Basic"

export const SelectAddress = styled(Select)`
  height: 44px;
  width: 100% !important;
  font-size: 14px;
  .ant-select-selector {
    border-radius: 12px;
    border-color: #c0c0c0 !important;
    box-shadow: none !important;
  }

  .ant-select-selector:focus-within {
    border-color: #ff4000 !important;
  }
`

export const InputTextAddress = styled(InputText)`
  height: 44px !important;
  font-size: 14px !important;
  border-color: #c0c0c0 !important;
`
