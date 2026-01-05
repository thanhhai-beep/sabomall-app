import { Tabs } from "antd"
import styled from "styled-components"

export const AddressTabs = styled(Tabs)`
  .ant-tabs-nav-operations {
    display: none !important;
  }

  .ant-tabs-nav-list {
    flex-grow: 1 !important;
    background-color: white;
    .ant-tabs-tab {
      flex-grow: 1 !important;
      display: flex;
      justify-content: center;
    }
  }
  .ant-tabs-content-holder {
    padding: 16px !important;
    background-color: white;
  }

  .ant-tabs-tab {
    padding-top: 8px;
    padding-bottom: 4px;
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
