"use client"

import { Form, Image, Spin } from "antd"
import classNames from "classnames"
import { concat, filter, isEmpty } from "lodash"
import React, { useState } from "react"
import { css } from "@emotion/css"
import { faEye, faPlus, faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { useUploadImage } from "@/hook/useUtxnk"

type Props = {
  formRef: any
}

export const FormDeclareImage: React.FC<Props> = ({ formRef }) => {
  const { setMessage } = useMessageNotification()
  const productImgs: any = Form.useWatch("productImgs", formRef) || []
  const callUploadImage = useUploadImage()
  const [isPreview, setIsPreview] = useState<boolean>(false)
  const [currentImage, setCurrentImage] = useState<number | null>(null)

  const handleChange = (files: any) => {
    const finalFiles: any = []
    const maxSizeInBytes = 5 * 1024 * 1024

    if (files.length + productImgs.length <= 5) {
      Array.from({ length: files.length })?.forEach((item, index: number) => {
        const itemFile = files[index]
        const isImage = itemFile.type.startsWith("image/")
        const types = itemFile.type.split("/")
        if (Number(itemFile?.size) <= maxSizeInBytes && !!isImage && ["jpeg", "png", "gif", "jpg", "webp"].includes(types[1])) {
          finalFiles.push(itemFile)
        } else if (Number(itemFile?.size) > maxSizeInBytes) {
          setMessage("Dung lượng ảnh không được vượt quá 5MB")
        } else if (!isImage || !["jpeg", "png", "gif", "jpg", "webp"].includes(types[1])) {
          setMessage("Định dạng file ảnh không hợp lệ")
        }
      })
      if (!isEmpty(finalFiles)) {
        callUploadImage.mutateAsync(finalFiles, {
          onSuccess: (data: any) => {
            if (!isEmpty(data?.data)) {
              formRef.setFieldsValue({
                productImgs: concat(productImgs, data?.data),
              })
            }
          },
          onError: () => {
            setMessage("Định dạng file ảnh không hợp lệ")
          },
        })
      }
    } else {
      setMessage("Tối đa 5 ảnh tải lên")
    }
  }

  return (
    <div>
      <Form.Item name="productImgs" hidden />
      <div className="flex flex-wrap mb-4 gap-2">
        {!isEmpty(productImgs) &&
          productImgs?.map((item: any, index: number) => (
            <div
              key={index}
              className={classNames(
                `relative w-[80px] h-[80px] overflow-hidden rounded-md ${css({
                  "&:hover": {
                    ".tool--image": {
                      display: "flex !important",
                    },
                  },
                })}`
              )}
            >
              <Image
                preview={{
                  mask: "",
                  visible: currentImage === index && isPreview,
                  onVisibleChange: () => {
                    setCurrentImage(null)
                    setIsPreview(false)
                  },
                }}
                src={item?.imageUrl}
                className="rounded-md overflow-hidden relative z-0 object-fill"
                width={80}
                height={80}
              />
              <div className="tool--image hidden w-[80px] h-[80px] absolute p-1 justify-center items-center z-10 top-0 left-0 gap-1 rounded-md">
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-10"></div>
                <FontAwesomeIcon
                  icon={faEye}
                  className="cursor-pointer text-white z-20"
                  onClick={() => {
                    setCurrentImage(index)
                    setIsPreview(true)
                  }}
                />
                <FontAwesomeIcon
                  icon={faXmark}
                  className="ml-1 cursor-pointer text-white z-20"
                  onClick={() => {
                    formRef.setFieldsValue({
                      productImgs: filter(productImgs, (iFil) => iFil?.imageUrl !== item?.imageUrl),
                    })
                  }}
                />
              </div>
            </div>
          ))}
        {productImgs?.length < 5 && (
          <div
            onClick={() => {
              if (!callUploadImage?.isPending) {
                document.getElementById("uploadImage")?.click()
              }
            }}
            className="w-[80px] h-[80px] border border-dashed rounded-md flex justify-center items-center cursor-pointer"
          >
            {callUploadImage?.isPending ? <Spin /> : <FontAwesomeIcon icon={faPlus} className="ml-1 text-gray_600" />}
          </div>
        )}
      </div>
      <input className="hidden" value="" multiple id="uploadImage" hidden type="file" accept="image/*" onChange={(e) => handleChange(e?.target.files)} />
    </div>
  )
}
