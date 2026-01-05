import PreviewVideo from "./TicketVideoPreview"
import { Image } from "antd"
import { cloneDeep } from "lodash"
import { useCallback, useState } from "react"
import { css } from "@emotion/css"

type TicketAttachmentsProps = {
  attachments: any[] | undefined
}

function TicketAttachments(props: TicketAttachmentsProps) {
  const { attachments } = props
  const [openPreviewVideo, setOpenPreviewVideo] = useState<any>(false)
  const [selectedVideo, setSelectedVideo] = useState<any>()

  const handleOpenPreviewVideoModal = useCallback((file: any) => {
    setOpenPreviewVideo(true)
    setSelectedVideo(file)
  }, [])

  const renderItemAttachments = useCallback(() => {
    if (attachments && attachments.length > 0) {
      const attachmentsTemp = cloneDeep(attachments)
      const conditionalRender = (file: any) => {
        if (file.type && file.type?.startsWith("video")) {
          return (
            <div
              className="cursor-pointer relative text-xs text-green_400 flex items-center whitespace-no-wrap h-[92px] w-[92px] rounded"
              onClick={() => {
                handleOpenPreviewVideoModal(file)
              }}
            >
              <video id="video-preview" className="h-[92px] w-[92px] rounded object-cover brightness-50" muted autoPlay>
                <source src={file?.presignedUrl} type="video/mp4" />
              </video>
              <span className="mask absolute h-[92px] w-[92px] rounded top-0 left-0 flex items-center justify-center">
                <i className="fa-solid fa-play text-white text-base"></i>
              </span>
            </div>
          )
        } else if (file.type && file.type?.startsWith("application")) {
          return (
            <span className="text-xs items-center flex">
              <a href={file.presignedUrl} target="blank" rel="noreferer" className="flex items-center text-green_400">
                <span>
                  <i className="fa-regular fa-file"></i>
                </span>
                <span className="text-xs ml-1">{file.name}</span>
              </a>
            </span>
          )
        } else {
          return (
            <div className={`h-[92px] w-[92px] rounded outline-[#B1B1B1]`}>
              <Image
                src={file.presignedUrl}
                alt={file.name}
                className={`h-[92px] w-[92px] rounded object-cover ${css({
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
        <div className="flex gap-4 flex-col">
          {attachmentsTemp.filter((file) => file.type?.startsWith("image") || file.type?.startsWith("video")).length >= 1 && (
            <div className="flex flex-wrap gap-2 items-center">
              <Image.PreviewGroup>
                {attachmentsTemp
                  // .filter((file) => file.type?.startsWith('image') || file.type?.startsWith('video') || isImageExtension.includes(getUrlExtension(file.url)))
                  .map((file, index) => {
                    return (
                      <div key={file.hash + index} className="">
                        {conditionalRender(file)}
                      </div>
                    )
                  })}
              </Image.PreviewGroup>
            </div>
          )}
        </div>
      )
    }
  }, [handleOpenPreviewVideoModal, attachments])

  return (
    <>
      <div className="flex flex-wrap w-full">{renderItemAttachments()}</div>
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

export default TicketAttachments
