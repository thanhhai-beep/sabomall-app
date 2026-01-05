import { Modal, Tabs } from "antd"
import styled from "styled-components"

export const OrderTabs = styled(Tabs)`
  .ant-tabs-nav-operations {
    display: none !important;
  }
  .ant-tabs-tab {
    padding: 16px !important;
  }
  .ant-tabs-tab-active {
    .ant-tabs-tab-btn {
      div {
        color: #ff4000 !important;
      }
    }
    .ant-badge-count {
      background: #ff4000 !important;
    }
  }
`

export const ModalConfirmReceived = styled(Modal)`
  .ant-modal-content {
    padding: 8px 16px 16px 16px;
    margin: 0 auto;
    @media (min-width: 375px) {
      width: 327px !important;
    }
  }
  .ant-modal-header {
    margin-bottom: 16px;
  }
  .ant-modal-footer {
    margin-top: 16px;
    display: flex;
    justify-content: space-between;

    & > button {
      width: 100%;
      height: 38px;
      font-size: 14px;
      font-weight: 400;
      border-radius: 8px;
    }
  }
  .ant-modal-close {
    top: 8px;
    &:hover {
      background: transparent;
      color: #7d7e7e;
    }
  }
  .ant-btn-default {
    border: none;
    color: #ff4000;
    &:hover {
      background: #ff40001a;
    }
  }
`
