import { css } from "@emotion/css"

export const drawerStyle = css`
  .ant-drawer-content-wrapper,
  .ant-drawer-content {
    border-radius: 16px 16px 0 0;
  }
  .ant-drawer-header {
    border-bottom: none;
  }
`

export const checkbox1688Style = css`
  .ant-checkbox {
    position: relative;
    top: -6px;
    @media only screen and (min-width: 490px) {
      position: relative;
      top: 0;
    }
  }
`
