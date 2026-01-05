"use client"

import { message, Upload, UploadFile, UploadProps } from "antd"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Resizer from "react-image-file-resizer"
import { faCamera } from "@fortawesome/pro-light-svg-icons"
import { faSearch } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { UploadApi } from "@/api/Client/UploadImage"

export const SearchHeaderSection = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [fileLength, setFileLength] = useState(0)
  const router = useRouter()
  useEffect(() => {
    if (fileLength == 1) {
      const formData = new FormData()
      if (Array.isArray(fileList)) {
        for (const file of fileList) {
          formData.append("file", new Blob([file as any]), file.name)
        }
      } else {
        return
      }
      if ((fileList[0]?.size || 0) >= 5242880) {
        alert("File upload không được lớn hơn 5MB")
        setFileLength(0)
        setFileList([])
        return
      } else {
        message.open({
          key: "updatable",
          type: "loading",
          content: "Đang tải ảnh...",
          duration: 0,
          icon: <i className="fa-solid fa-spinner-third text-primary animate-spin mr-1" />,
        })

        UploadApi.uploadImage(formData)
          .then((res) => {
            setFileLength(0)
            setFileList([])
            const data = res?.data
            router.push("/search/image-search?imageId=" + data.imageId)
          })
          .catch(() => {
            alert("Upload ảnh thất bại!")
          })
          .finally(() => {
            message.destroy()
          })
      }
    }
  }, [fileList, fileLength, router])

  const uploadProps: UploadProps = {
    name: "file",
    multiple: false,
    action: undefined,
    accept: "image/*",
    fileList,
    beforeUpload: async (_, fileList) => {
      let check = true
      fileList.forEach((file: any) => {
        if (file.type !== "image/jpeg" && file.type !== "image/png" && file.type !== "image/gif" && file.type !== "image/jpg" && file.type !== "image/heic") {
          alert("Chỉ được upload file ảnh")
          check = false
          return false
        }
      })
      if (!check) return false
      const image = await resizeFile(fileList[0])
      setFileList([image as UploadFile])
      setFileLength(fileList.length)
      return false
    },
    showUploadList: false,
  }

  const resizeFile = (file: Blob) =>
    new Promise((resolve) => {
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          resolve(uri)
        },
        "file"
      )
    })
  return (
    <div className=" bg-white p-4 pb-2 fixed top-0 no-underline z-[100] left-0 right-0 md:hidden">
      <div className="flex flex-row border-solid border-[1px] border-primary gap-2 rounded-xl  p-[1px] pl-2  justify-center items-center  ">
        <Upload {...uploadProps}>
          <FontAwesomeIcon className=" text-[19px] text-gray_900" icon={faCamera} />
        </Upload>
        <div className="text-primary text-sm flex-1  relative">
          <a
            className="absolute top-0 left-0 w-full h-full z-10"
            onClick={(e) => {
              e.stopPropagation()
              router.push("/search")
            }}
          ></a>
          Bạn muốn mua gì hôm nay?
        </div>
        <div className="bg-gradient-to-r from-primary to-orange_600 px-4  rounded-xl py-[6px] relative">
          <a
            className="absolute top-0 left-0 w-full h-full z-10"
            onClick={(e) => {
              e.stopPropagation()
              router.push("/search")
            }}
          ></a>
          <FontAwesomeIcon icon={faSearch} className="text-white pt-[1px]  " />
        </div>
      </div>
    </div>
  )
}
