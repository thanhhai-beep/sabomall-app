import { Modal } from "antd"
import styled from "styled-components"
import { Button } from "@component/DesignSystem/Basic"

export const ModalDeleteAddress = styled(Modal)`
  .ant-modal-content {
    padding: 16px !important;
  }

  .ant-modal-header {
    margin-bottom: 2px !important;
    .ant-modal-title {
      text-align: center;
      color: #1a1a1a;
      font-size: 16px;
      font-weight: 590;
      line-height: 22px;
      word-wrap: break-word;
    }
  }
`

export const ButtonDeleteAddress = styled(Button)`
  height: 36px !important;
`
