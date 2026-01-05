"use client"

import { Upload, UploadFile } from "antd"
import { RcFile, UploadProps } from "antd/es/upload"
import { Dispatch, forwardRef, SetStateAction, useImperativeHandle, useRef, useState } from "react"
import { faPaperclip } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useMessageNotification } from "@/hook/useMessageNotification"

function getFileExtensionFromUrl(url: string) {
  const lastDotIndex = url.lastIndexOf(".")
  if (lastDotIndex === -1 || lastDotIndex === url.length - 1) {
    return ""
  }
  const fileExtension = url.substr(lastDotIndex + 1)
  return fileExtension
}

interface CommentUploadProps extends UploadProps {
  setPreviews?: Dispatch<SetStateAction<any>>
}

const CommentUploadFile = forwardRef((props: CommentUploadProps, ref) => {
  const { setPreviews } = props
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const uploadRef = useRef<any>(null)
  const { setMessage } = useMessageNotification()

  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    const temp: any = newFileList.map((file) => {
      const preview = URL.createObjectURL(file.originFileObj as RcFile)
      return {
        ...file,
        preview,
      }
    })
    setFileList(temp)
    setPreviews && setPreviews(temp)
  }

  const beforeUpload = (file: RcFile, fileList: any) => {
    const maxSizeInBytes = 10 * 1024 * 1024
    if (file.size >= maxSizeInBytes || (fileList && fileList.filter((file: RcFile) => file.size >= maxSizeInBytes).length >= 1)) {
      setMessage("Kích thước tệp không được vượt quá 10MB")
      return Upload.LIST_IGNORE
    }
    if (fileList && fileList.length > 10) {
      setMessage("Số lượng file đính kèm không được vượt quá 10 file")
      return Upload.LIST_IGNORE
    }

    const isImg = file.type.startsWith("image")
    const isVideo = file.type.startsWith("video") || file.type.startsWith("audio")
    const isApplications = file.type.startsWith("application") && ["doc", "docx", "xlsx", "xls", "pdf"].includes(getFileExtensionFromUrl(file.name))
    const isTextFile = file.type.startsWith("text")
    if (!isImg && !isVideo && !isApplications && !isTextFile) {
      setMessage("Định dạng file ảnh không hợp lệ")
      return Upload.LIST_IGNORE
    }
  }

  useImperativeHandle(ref, () => ({
    setFileList,
  }))

  return (
    <section
      className=""
      onClick={() => {
        setTimeout(() => {
          document.getElementById("comment-input")?.focus()
        }, 500)
      }}
    >
      <Upload
        ref={uploadRef}
        accept=".doc,.docx,.xlsx,.xls,image/*,.pdf,video/*,.mp3,.txt, audio/"
        fileList={fileList}
        onChange={handleChange}
        beforeUpload={beforeUpload}
        maxCount={10}
        multiple
        showUploadList={false}
        customRequest={() => undefined}
      >
        {/* <Tooltip title={'Chọn tối đa 10 file đính kèm'}> */}
        <span className="text-gray_600 hover:text-primary">
          <i className="fa-regular fa-paperclip"></i>
          <span className="ml-1 text-xs">
            <FontAwesomeIcon icon={faPaperclip} className="text-primary text-base" />
          </span>
        </span>
        {/* </Tooltip> */}
      </Upload>
    </section>
  )
})

CommentUploadFile.displayName = "CommentUploadFile"

export default CommentUploadFile
