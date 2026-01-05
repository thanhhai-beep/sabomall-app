import { css } from "@emotion/css"

export const tableStyle = css`
  border-spacing: 0;
  border-collapse: collapse;
  padding: 0.5rem;
  thead th {
    background-color: #f9471b;
    color: white;
  }
  tr td,
  tr th {
    border: 1px solid #ccc;
    padding: 0.5rem;
  }
`

export const cardStyle = css`
  .ant-card-head {
    background-color: #f6f6f6 !important;
    color: #7d7e7e !important;
  }
  .ant-card-head-title {
    font-weight: 400 !important;
  }
`

export const modalStyle = css`
  .ant-modal {
    top: 20px;
  }
  .ant-modal-content {
    padding: 16px 20px;
  }
  .ant-card-body {
    padding: 16px;
  }
`
