import { Modal, Timeline } from "antd"
import styled from "styled-components"
import { css } from "@emotion/css"

export const TimelineDetailOrder = styled(Timeline)`
  margin-left: 28px;
  .ant-timeline-item-content {
    margin-left: 20px;
    padding: 3px 0;
  }
  .ant-timeline-item-last {
    display: none;
  }
  .ant-timeline-item-tail {
    height: 24px;
  }
  .ant-timeline-item {
    padding: 0;
    margin-bottom: -10px;
  }
`
export const drawerStyle = css`
  .ant-drawer-content-wrapper {
    height: auto !important;
    border-radius: 16px 16px 0 0;
  }
  .ant-drawer-body {
    padding: 8px 16px;
  }
  .ant-drawer-content {
    border-radius: 16px 16px 0 0;
  }
`
export const TimelineModalOrderStatus = styled(Timeline)`
  margin-left: -64px !important;
  .ant-timeline-item {
    margin-bottom: 0 !important;
    .ant-timeline-item-head {
      padding-top: 5px !important;
    }
    .ant-timeline-item-tail {
      margin-top: 10px !important;
      background-color: #efefef;
    }
  }
`

export const ModalUpdateNoteOrder = styled(Modal)`
  width: calc(100vw - 32px) !important;
  .ant-modal-content {
    padding: 16px !important;
    padding-top: 8px !important;
    .ant-modal-close {
      margin-top: -8px !important;
    }
    .ant-modal-header {
      margin-bottom: 16px !important;
    }
  }

  .ant-form-item {
    margin-bottom: 0 !important;
  }
  .ant-modal-footer {
    margin-top: 16px !important;
  }

  .ant-modal-title {
    text-align: center;
    color: #1a1a1a;
    font-size: 16px;
    font-weight: 590;
    line-height: 22px;
    word-wrap: break-word;
  }
`
