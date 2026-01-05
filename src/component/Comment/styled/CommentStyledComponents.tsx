import { Spin } from "antd"
import classNames from "classnames"

export const StyledInfiniteLoader = () => (
  <div className={classNames("py-5 flex w-full items-center justify-center h-5", "animate-pulse")}>
    <div>
      <Spin spinning />
    </div>
  </div>
)

export const InitialCommentItemLoading = () => (
  <div className={classNames("", "p-2 mb-2 rounded-xl bg-gray_50")}>
    <div className="flex gap-3 animate-pulse">
      <div className="rounded-full bg-gray_800 w-8 h-8"></div>
      <div className="flex-1 space-y-2">
        <div className="h-4 rounded-lg w-1/4 bg-gray_800" />
        <div className="h-4 rounded-lg w-full bg-gray_800" />
        <div className="h-4 rounded-lg w-1/2 bg-gray_800" />
      </div>
    </div>
  </div>
)

export const CommentListLoading = () => (
  <div>
    {Array.from({ length: 7 }, (_, index) => index + 1).map((ele) => (
      <InitialCommentItemLoading key={"_" + ele} />
    ))}
  </div>
)
