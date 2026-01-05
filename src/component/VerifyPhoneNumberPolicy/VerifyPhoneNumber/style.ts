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

export const inputPhoneNumberStyle = css`
  &:hover {
    .input-phone-number {
      border-color: #ebebeb !important;
    }
  }
  .ant-select {
    .ant-select-selector {
      background-color: #fafafa !important;
    }
  }
  &.touched .ant-input {
    background-color: white !important;
  }
  .select-country.select-country-override {
    pointer-events: none;
    .ant-select-selector {
      border: 1px solid #ebebeb !important;
    }
  }
  &.touched,
  &.focused {
    .input-phone-number {
      border-color: red !important;
    }
  }
`
