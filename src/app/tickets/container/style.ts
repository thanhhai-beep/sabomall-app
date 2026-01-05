import classNames from "classnames"
import { css } from "@emotion/css"

export const styledTag = (active: boolean) => {
  return `rounded-xl border border-neutral_300 text-xs text-gray_700 px-3 py-1 whitespace-nowrap bg-white ${
    active
      ? classNames(
          css({
            border: "1px solid #FF4000 !important",
            background: "rgba(255, 64, 0, 0.10) !important",
            color: "#FF4000 !important",
          })
        )
      : ""
  }`
}
