"use client"

import PreviewVideo from "./PreviewVideo"
import { Avatar, Image } from "antd"
import classNames from "classnames"
import dayjs from "dayjs"
import "dayjs/locale/vi"
import relativeTime from "dayjs/plugin/relativeTime"
import Linkify from "linkify-react"
import { useCallback, useMemo, useState } from "react"
import { css } from "@emotion/css"
import { getUrlExtension } from "@util/Common"
import { useGetSupportListQuery, useGetSupportQuery } from "@/hook/useSupporterDisplay"

dayjs.extend(relativeTime) // Load dữ liệu ngôn ngữ
dayjs.locale("vi") // Đặt ngôn ngữ sử dụng (ví dụ: tiếng Việt)

export type CommentItemView = {} & any

function CommentItem({ item }: { item: CommentItemView }) {
  const [openPreviewVideo, setOpenPreviewVideo] = useState<any>(false)
  const [selectedVideo, setSelectedVideo] = useState<any>()
  const { data: dataSupport } = useGetSupportQuery()
  const { data: dataListSupport } = useGetSupportListQuery()
  const handleOpenPreviewVideoModal = useCallback((file: any) => {
    setOpenPreviewVideo(true)
    setSelectedVideo(file)
  }, [])

  const renderItemAttachments = useCallback(() => {
    if (item && item.attachments && item.attachments.length > 0) {
      const isImageExtension = ["pjpeg", "tiff", "jfif", "gif", "pjp", "avif"]
      const attachmentsTemp = [...item.attachments]
      const conditionalRender = (file: any) => {
        if (file.type?.startsWith("video")) {
          return (
            <div
              className="cursor-pointer relative text-xs text-green_400 flex items-center whitespace-no-wrap h-16 w-16 rounded"
              onClick={() => {
                handleOpenPreviewVideoModal(file)
              }}
            >
              {/* <span>
                <i className="fa-regular fa-file"></i>
              </span>
              <span className="ml-1">{file.name}</span> */}
              <video id="video-preview" className="h-16 w-16 rounded object-cover brightness-50" muted autoPlay>
                <source src={file?.url} type="video/mp4" />
              </video>
              <span className="mask absolute h-16 w-16 rounded top-0 left-0 flex items-center justify-center">
                <i className="fa-solid fa-play text-white text-base"></i>
              </span>
            </div>
          )
        } else if (file.type?.startsWith("application") || file.type?.startsWith("text") || file.type?.startsWith("audio")) {
          return (
            <span className="text-xs items-center flex">
              {/* <Tooltip title={file.name}> */}
              <a href={file.url} target="blank" rel="noreferer" className="flex items-center text-green_400">
                <span>
                  <i className="fa-regular fa-file"></i>
                </span>
                <span className="text-xs ml-1">{file.name}</span>
              </a>
              {/* </Tooltip> */}
            </span>
          )
        } else {
          return (
            <div className={`h-16 w-16 rounded outline-[#B1B1B1]`}>
              <Image
                src={file.url}
                alt={file?.name?.substring(0, 7)}
                className={`h-16 w-16 rounded object-cover ${css({
                  "+.ant-image-mask": {
                    borderRadius: 4,
                  },
                })}`}
                preview={{
                  mask: (
                    <span>
                      <i className="fa-regular fa-eye"></i>
                    </span>
                  ),
                }}
              />
            </div>
          )
        }
      }

      return (
        <div className="flex flex-col gap-3">
          {attachmentsTemp.filter((file) => file.type?.startsWith("image") || file.type?.startsWith("video") || isImageExtension.includes(getUrlExtension(file.url))).length >= 1 && (
            <div className="flex gap-2 items-center flex-wrap">
              <Image.PreviewGroup>
                {attachmentsTemp
                  .filter((file) => file.type?.startsWith("image") || file.type?.startsWith("video") || isImageExtension.includes(getUrlExtension(file.url)))
                  .map((file, index) => {
                    return <div key={file.hash + index}>{conditionalRender(file)}</div>
                  })}
              </Image.PreviewGroup>
            </div>
          )}
          {attachmentsTemp.filter((file) => !file.type?.startsWith("image") && !file.type?.startsWith("video") && !isImageExtension.includes(getUrlExtension(file.url))).length >= 1 && (
            <div className="flex gap-5 flex-wrap">
              {attachmentsTemp
                .filter((file) => !file.type?.startsWith("image") && !file.type?.startsWith("video") && !isImageExtension.includes(getUrlExtension(file.url)))
                .map((file, index) => {
                  return <div key={file.hash + index}>{conditionalRender(file)}</div>
                })}
            </div>
          )}
        </div>
      )
    }
  }, [item, handleOpenPreviewVideoModal])

  const roleSupport = useMemo(() => {
    const role = dataSupport?.find((itemSupport: any) => itemSupport?.username === item?.customer || itemSupport?.username === item?.author?.username)
    const roleList = dataListSupport?.find((itemList: any) => itemList?.code === role?.role)
    return {
      role: role?.role,
      name: roleList?.name,
    }
  }, [dataSupport, dataListSupport, item?.customer, item?.author])

  return (
    <>
      <div id={item.id} className={classNames("px-2 py-2 border-b-0 mb-2 rounded-xl", roleSupport?.role == "CSKH" ? "bg-pink_50" : roleSupport?.role == "GDV" ? "bg-green_50" : "bg-gray_50")}>
        <div className={`flex w-full items-center`}>
          <div className="flex w-full items-start gap-3">
            <Avatar src={item.author?.avatar} className={classNames("[>img]:w-10 [>img]:h-10")} />
            <div className="flex flex-col w-full">
              <div className={``}>
                {/* <span className="text-sm font-medium">{item.author?.fullname}</span> */}
                <span className={classNames("text-sm font-medium", roleSupport?.role == "CSKH" ? "text-primary" : roleSupport?.role == "GDV" ? "text-green_900" : "")}>
                  {roleSupport?.name || item?.author?.fullname}
                </span>
              </div>

              <Linkify
                as="span"
                options={{
                  render: ({ attributes, content }) => {
                    const { ...props } = attributes
                    return (
                      <a {...props} target="blank" rel="noreferer" className="break-all">
                        {content}
                      </a>
                    )
                  },
                }}
              >
                <span className={"whitespace-pre-line text-gray_900 text-xs break-words"}>{item.content}</span>
              </Linkify>

              {item.attachments && item.attachments.length >= 1 && <div className="my-2">{renderItemAttachments()}</div>}
              <div className="mt-1.5 text-xs text-[#7E7E7E]">{dayjs(item.timestamp).format("HH:mm DD/MM/YYYY")}</div>
              {/* <div className="mt-1.5 text-xs text-[#7E7E7E] first-letter:uppercase"> {dayjs(item.timestamp).fromNow()}</div> */}
            </div>
          </div>
        </div>
      </div>
      <PreviewVideo
        selectedFile={selectedVideo}
        open={openPreviewVideo}
        onCancel={() => {
          setSelectedVideo(undefined)
          setOpenPreviewVideo(false)
        }}
      />
    </>
  )
}

export default CommentItem
