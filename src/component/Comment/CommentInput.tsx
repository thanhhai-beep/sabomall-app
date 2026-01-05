"use client"

import CommentUploadFile from "./CommentUploadFile"
import PreviewVideo from "./PreviewVideo"
import { Button, Form, Image, Input, UploadFile } from "antd"
import { RcFile } from "antd/es/upload"
import classNames from "classnames"
import { isEmpty } from "lodash"
import { useParams, usePathname } from "next/navigation"
import { Dispatch, SetStateAction, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { css } from "@emotion/css"
import { faEye } from "@fortawesome/pro-regular-svg-icons"
import { faPlay, faXmark } from "@fortawesome/pro-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useCreateOrderComment } from "@/hook/useOrder"
import { useCreateTicketComment } from "@/hook/useTicketDetail"

type CommentInputProps = {
  refetch?: any
  setClientHeight: Dispatch<SetStateAction<number>>
}

const CommentInput = (props: CommentInputProps) => {
  const { code } = useParams()
  const { refetch, setClientHeight } = props
  const uploadButtonRef = useRef<any>(null)
  const [previews, setPreviews] = useState<any[]>()
  const [openPreviewVideo, setOpenPreviewVideo] = useState<any>(false)
  const [selectedVideo, setSelectedVideo] = useState<any>()
  const [form] = Form.useForm()
  const comment = Form.useWatch("content", form)
  const pathname = usePathname()
  const { setMessage } = useMessageNotification()

  const orderCommentMutation: any = useCreateOrderComment(code as string)
  const ticketCommentMutation: any = useCreateTicketComment(code as string)

  const inputSectionRef = useRef<any>(null)
  const btnRef = useRef<any>(null)

  const handleActiontByPathnameConditions = useMemo(() => {
    let handler = "orderDetail"
    if (pathname.startsWith("/tickets")) handler = "ticketDetail"
    return handler
  }, [pathname])

  const textAreaRef = useRef<any>(null)
  const previewAreaRef = useRef<any>(null)

  const handleKeyPress = (event: any) => {
    if ((event.ctrlKey && event.key === "Enter") || (event.key === "Enter" && (event.metaKey || event.ctrlKey))) {
      if ((!comment && (!previews || (previews && previews?.length === 0))) || orderCommentMutation.isLoading) {
        event.preventDefault()
      } else {
        handleCreateComment()
      }
    }
  }

  const handleCreateComment = useCallback(() => {
    const formData = new FormData()
    if (previews) {
      previews.map((file) => {
        formData.append("attachments", new Blob([file.originFileObj]), file.name)
      })
    }

    const body: any = {
      comment: isEmpty(form.getFieldsValue(true)) ? { contet: "" } : form.getFieldsValue(true),
    }

    if (body) {
      for (const prop in body) {
        formData.append(prop, new Blob([JSON.stringify(body[prop])], { type: "application/json" }))
      }
    }

    if (handleActiontByPathnameConditions === "orderDetail") {
      orderCommentMutation.mutate(formData, {
        onError(error: any) {
          if (error?.response?.data?.title === "CommentContentProblem") {
            setMessage("Bạn chưa nhập nội dung trao đổi")
          } else setMessage("Đã có lỗi xảy ra")
        },
        onSuccess() {
          setPreviews([])
          form.resetFields()
          refetch && refetch()
          uploadButtonRef && uploadButtonRef.current?.setFileList([])
        },
      })
    }

    if (handleActiontByPathnameConditions === "ticketDetail") {
      ticketCommentMutation.mutate(formData, {
        onSuccess() {
          setPreviews([])
          form.resetFields()
          refetch && refetch()
          uploadButtonRef && uploadButtonRef.current?.setFileList([])
        },
        onError(error: any) {
          if (error.response?.data?.title?.replace(/[^\w\s]/gi, "") === "comment_content") {
            setMessage("Nội dung trao đổi không được bỏ trống")
          } else if (error.response?.data?.title?.replace(/[^\w\s]/gi, "") === "Constraint Violation") {
            setMessage("Nội dung trao đổi quá dài hoặc không hợp lệ")
          } else setMessage("Đã có lỗi xảy ra. Vui lòng thử lại sau")
        },
      })
    }

    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previews, form, handleActiontByPathnameConditions])

  const handleRemovePreviewItem = useCallback(
    (file: any) => {
      const previewTemp = previews ? [...previews] : []
      if (previews && previewTemp.length > 0) {
        const idxToSplice = previews.findIndex((item) => item.uid === file.uid)
        previewTemp.splice(idxToSplice, 1)
        setPreviews(previewTemp)
        uploadButtonRef.current.setFileList(previewTemp)
      }
    },
    [previews]
  )

  const handleOpenPreviewVideoModal = useCallback((file: UploadFile) => {
    setOpenPreviewVideo(true)
    setSelectedVideo(file)
  }, [])

  const handleRenderImageItem = useCallback(
    (file: any) => {
      return (
        <div className="backdrop-brightness-50 rounded relative">
          <Image
            src={file.preview}
            alt={file.hash}
            className={`h-[60px] w-[60px] rounded ${css({
              "+.ant-image-mask": {
                borderRadius: 4,
              },
            })} bg-white/30 backdrop-blur-sm`}
            preview={{
              mask: (
                <span>
                  <FontAwesomeIcon icon={faEye} className="" />
                </span>
              ),
            }}
          />
          <span className="remove-icon cursor-pointer text-xs px-1 absolute top-0 right-0 z-10 text-white bg-slate-200 rounded-full" onClick={() => handleRemovePreviewItem(file)}>
            <FontAwesomeIcon icon={faXmark} className="" />
          </span>
        </div>
      )
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [previews]
  )

  const handleRenderPreviewFile = useCallback(
    (file: any) => {
      const fileType = file.originFileObj.type
      if (fileType && (fileType as string)) {
        if (fileType.startsWith("video")) {
          return (
            <div
              className="cursor-pointer relative"
              onClick={() => {
                handleOpenPreviewVideoModal(file)
              }}
            >
              <video id="video-preview" className="h-[60px] w-[60px] rounded object-cover brightness-50" muted autoPlay>
                <source src={(file as RcFile) ? file.preview : file?.preview} type="video/mp4" />
              </video>
              <span className="mask absolute h-[60px] w-[60px] rounded top-0 left-0 flex items-center justify-center">
                <FontAwesomeIcon icon={faPlay} className="" />
              </span>
            </div>
          )
        } else if (fileType.startsWith("application") || fileType.startsWith("text") || fileType.startsWith("audio")) {
          return (
            <span className="flex items-center text-green_400">
              <a href={file.preview} target="blank" rel="noreferer" className="flex justify-center text-green_400">
                <span>{file.name}</span>
              </a>
            </span>
          )
        }
      }
    },
    //eslint-disable-next-line react-hooks/exhaustive-deps
    [previews]
  )

  const enableSendComment = useMemo(() => {
    return ((!comment || (comment && /^ *$/.test(comment))) && (!previews || (previews && previews?.length === 0))) || orderCommentMutation.isLoading || ticketCommentMutation.isLoading
  }, [comment, previews, ticketCommentMutation, orderCommentMutation])

  useEffect(() => {
    const r = inputSectionRef?.current
    // if (previews && previews.length > 0) {
    setClientHeight(+r.clientHeight + 10)
    // }
  }, [inputSectionRef, previews, setClientHeight])

  return (
    <section ref={inputSectionRef}>
      {previews && previews.length >= 1 && (
        <div className="flex flex-col gap-2 bg-white p-3" ref={previewAreaRef}>
          <Image.PreviewGroup>
            {previews && (
              <div className="flex gap-2 w-full items-center overflow-x-auto">
                {previews
                  .filter((file) => file.type.startsWith("image"))
                  .map((file) => {
                    return (
                      <div className="preview-item flex items-center relative" key={file.uid}>
                        {handleRenderImageItem(file)}
                      </div>
                    )
                  })}
                {previews
                  .filter((file) => file.type.startsWith("video"))
                  .map((file) => {
                    return (
                      <div className="text-xs text-green_400 cursor-pointer relative flex" key={file.uid}>
                        {handleRenderPreviewFile(file)}
                        <span className="remove-icon cursor-pointer text-xs absolute top-0.5 right-1 z-10 text-white" onClick={() => handleRemovePreviewItem(file)}>
                          <FontAwesomeIcon icon={faXmark} className="" />
                        </span>
                      </div>
                    )
                  })}
              </div>
            )}
            {previews && (
              <div className="flex gap-3 flex-wrap mt-1">
                {previews
                  .filter((file) => !file.type.startsWith("image") && !file.type.startsWith("video"))
                  .map((file) => {
                    return (
                      <div className="text-xs text-green_400 cursor-pointer relative flex" key={file.uid}>
                        {handleRenderPreviewFile(file)}
                        <span className="remove-icon cursor-pointer text-xs ml-2" onClick={() => handleRemovePreviewItem(file)}>
                          <FontAwesomeIcon icon={faXmark} className="" />
                        </span>
                      </div>
                    )
                  })}
              </div>
            )}
          </Image.PreviewGroup>
        </div>
      )}

      <div className="w-full items-center flex gap-3 bg-white">
        <div>
          {(!previews || (previews && previews.length <= 10)) && (
            <>
              <CommentUploadFile setPreviews={setPreviews} ref={uploadButtonRef} />
            </>
          )}
        </div>
        <div className="flex-1 items-center w-full">
          <Form form={form}>
            <Form.Item name={"content"} className="mb-0">
              <Input.TextArea
                id="comment-input"
                onKeyDown={handleKeyPress}
                ref={textAreaRef}
                placeholder="Nhập nội dung cần trao đổi"
                rows={1}
                className={classNames(`resize-none focus:border-primary box-border focus:cursor-auto`, `rounded-xl border-neutral_300 w-full`, `[&::placeholder]:text-xs [&::placeholder]:pt-1`)}
                maxLength={1000}
                onChange={() => {
                  btnRef?.current?.removeAttribute("disabled")
                }}
              />
            </Form.Item>
          </Form>
        </div>
        <Button
          className={classNames(
            "bg-primary text-white border border-primary hover:bg-orange_700 focus:bg-orange_900",
            "disabled:!bg-wax-flower-300 disabled:!text-white disabled:border disabled:!border-wax-flower-300 disabled:cursor-not-allowed"
          )}
          ref={btnRef}
          onClick={() => {
            if (btnRef.current) {
              btnRef?.current?.setAttribute("disabled", "disabled")
            }
            handleCreateComment()
          }}
          disabled={enableSendComment}
          loading={orderCommentMutation.isLoading || ticketCommentMutation.isLoading}
        >
          Gửi
        </Button>
      </div>

      <PreviewVideo
        open={openPreviewVideo}
        onCancel={() => {
          setOpenPreviewVideo(false)
          setSelectedVideo(undefined)
        }}
        selectedFile={selectedVideo}
      />
    </section>
  )
}

export default CommentInput
