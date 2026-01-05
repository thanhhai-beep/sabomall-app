import { css } from "@emotion/css"

export const DashDivider = () => (
  <div
    className={css`
      width: 100%;
      height: 1px;
      background-image: repeating-linear-gradient(90deg, #ebebeb 0 10px, transparent 10px 20px);
    `}
  />
)
