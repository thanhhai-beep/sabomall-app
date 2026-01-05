import { css } from "@emotion/css"

export const styleModal = css`
  .ant-modal-content {
    width: 100%;
    max-width: 359px;
    padding: 16px;
    border-radius: 20px;
    background: #ff6d1f;
    left: 50%;
    transform: translateX(-50%);
  }
  .ant-modal-close-icon {
    color: #fff;
  }
  button {
    border-radius: 9999px !important;
  }
  .ant-checkbox-checked {
    .ant-checkbox-inner {
      background-color: #ff4000 !important;
    }
  }
  .ant-checkbox-inner {
    background-color: transparent;
    border-color: #fff !important;
  }
  .ant-modal-close {
    top: 5px;
  }
`
export const styleDrawer = css`
  .ant-drawer-body {
    padding: 8px 0px;
  }
`
