"use client"

import { useCreateTicketMutation, useReasonsTicketQuery, useSolutionsTicketQuery } from "../hooks"
import { DrawerNotification } from "./components/DrawerNotifition"
import { DrawerReason } from "./components/DrawerReason"
import { DrawerSolution } from "./components/DrawerSolution"
import SuccessCreateTicket from "./components/SuccessCreateTicket"
import { Form, Image as ImageAnt, Skeleton, Upload, UploadFile } from "antd"
import { RcFile, UploadProps } from "antd/es/upload"
import classNames from "classnames"
import { set } from "lodash"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useMemo, useState } from "react"
import { css } from "@emotion/css"
import { faAngleLeft, faAngleRight, faEye, faPlus, faXmark } from "@fortawesome/pro-light-svg-icons"
import { faCircleInfo } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button, InputText } from "@/component/DesignSystem/Basic"
import { InputNumber } from "@/component/DesignSystem/Basic/InputNumber"
import { InputPrice } from "@/component/DesignSystem/Basic/InputPrice"
import { InputTextArea } from "@/component/DesignSystem/Basic/InputTextarea"
import { Upload as UploadCustom } from "@/component/DesignSystem/Basic/Upload"
import { TitlePage } from "@/component/TitlePage"
import { useMessageNotification } from "@/hook/useMessageNotification"
import { TReason, TSolution, TTicket, TTicketCreate } from "@/type/Ticket"

type ErrorResponse = {
  response: {
    data: {
      status: number
      title: string
      detail: string
      error: string
      error_description: string
    }
  }
}

export default function CreateTicketContainer() {
  const [form] = Form.useForm()
  const router = useRouter()

  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [isPreviewImage, setIsPreviewImage] = useState<boolean>(false)
  const [isOpenDrawerNotifition, setIsOpenNotifition] = useState(false)
  const [isOpenDrawerSolution, setIsOpenDrawerSolution] = useState(false)
  const [isOpenDrawerReason, setIsOpenDrawerReason] = useState(false)
  const [previewImage, setPreviewImage] = useState<string>()
  const [selectedSolution, setSelectedSolution] = useState<TSolution>()
  const [selectedReason, setSelectedReason] = useState<TReason>()
  const [selectedReasonProduct, setSelectedReasonProduct] = useState<TReason>()
  const [isSubmit, setIsSubmit] = useState(false)
  const [reasonProduct, setReasonProduct] = useState<string | undefined>()
  const [ticketResponse, setTicketResponse] = useState<TTicket>()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isLoadingUpload, setIsLoadingUpload] = useState<boolean>(false)

  const searchParams = useSearchParams()
  const orderCode = searchParams.get("orderCode")

  const { setMessage } = useMessageNotification()

  const { data: reasons } = useReasonsTicketQuery({ type: "order" })
  const { data: reasonsProduct } = useReasonsTicketQuery({ type: "ORDER_PRODUCT" })
  const { data: solutions } = useSolutionsTicketQuery()
  const createTicketMutation = useCreateTicketMutation()

  const relatedProductWatch = Form.useWatch("relatedProduct", form)
  const relatedOrderWatch = Form.useWatch("relatedOrder", form)

  useEffect(() => {
    if (relatedProductWatch) {
      setSelectedReason(undefined)
    }

    if (relatedProductWatch?.trim() === "") {
      setSelectedReasonProduct(undefined)
    }
  }, [relatedProductWatch])

  useEffect(() => {
    setReasonProduct(relatedProductWatch?.trim())
  }, [relatedProductWatch])

  const newReasons = useMemo(() => {
    let newState = reasons
    if (relatedProductWatch && relatedProductWatch?.trim() !== "" && (orderCode || relatedOrderWatch)) {
      newState = reasonsProduct
    }

    return newState
  }, [reasons, reasonsProduct, relatedProductWatch, orderCode, relatedOrderWatch])

  const modifiedData = (values: TTicketCreate) => {
    delete values?.images
    const body = {
      ...values,
      name: `Đơn hàng ${values?.relatedOrder}${values?.relatedProduct?.trim() ? ", Sản phẩm " + values?.relatedProduct : ""}`,
      ticketType: "ORDER",
      solutionCode: selectedSolution?.code,
      reasonCode: selectedReason?.code ? selectedReason?.code : selectedReasonProduct?.code,
      reasonData: {
        reasonDetail: [],
      },
      description: values?.description?.toString()?.trim(),
      relatedProduct: values?.relatedProduct ? values?.relatedProduct.trim() : "",
    }
    if (body?.suggest) set(body, "suggest", Number(body?.suggest?.replace(",", ".")))

    const formData = new FormData()
    fileList.length > 0 && fileList.map((file: any) => formData.append("attachments", new Blob([file?.originFileObj]), file.name))
    formData.append("claim", new Blob([JSON.stringify(body)], { type: "application/json" }))
    return formData
  }

  const handleFinishForm = (values: TTicketCreate) => {
    if (!selectedSolution || (!selectedReason && !selectedReasonProduct)) return
    setIsLoading(true)
    const formData = modifiedData(values)
    createTicketMutation
      .mutateAsync(formData)
      .then((res) => {
        setTicketResponse(res.data)
      })
      .catch((error: ErrorResponse) => {
        const { detail, title, error: err, status } = error.response.data
        let message = ""
        if (title === "suggest_not_allow") message = "Số  tiền đề xuất phải lớn hơn 0"
        if (title === "description_must_not_be_null") message = "Mô tả khiếu nại không được để trống"
        if (title === "order_not_found") message = `Mã đơn hàng không hợp lệ`
        if (title === "suggest_invalid") message = "Số tiền đề xuất phải là số nguyên dương"
        if (title === "product_not_found") message = "Mã sản phẩm không hợp lệ"
        if (title === "Inter") message = "Mã sản phẩm không hợp lệ"
        if (status === 500) message = "Máy chủ gặp sự cố. Vui lòng thử lại!"
        if (title === "invalid_not_received_quantity") {
          const [, quantity] = detail.split(":")
          message = `Số lượng còn thiếu không được vượt quá: ${quantity?.trim()}`
        }
        if (err === "unauthorized") message = `Bạn đã hết phiên đăng nhập. Vui lòng kiểm tra lại!`

        setMessage(message || detail)
      })
      .finally(() => setIsLoading(false))
  }

  const handleChangeOpenSolutionDrawer = () => {
    setIsOpenDrawerSolution(!isOpenDrawerSolution)
  }

  const handleChangeOpenReasonDrawer = () => {
    setIsOpenDrawerReason(!isOpenDrawerReason)
  }

  const handleChangeSelectedSolution = (solution: TSolution) => {
    setSelectedSolution(solution)
  }

  const handleChangeSelectedReason = (reason: TReason) => {
    !reasonProduct ? setSelectedReason(reason) : setSelectedReasonProduct(reason)
  }

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader()
        reader.readAsDataURL(file.originFileObj as RcFile)
        reader.onload = () => resolve(reader.result as string)
      })
    }
    const image = new Image()
    image.src = src
    setIsPreviewImage(!isPreviewImage)
    setPreviewImage(src)
  }

  const beforeUpload = (file: RcFile, newFileList: any) => {
    const maxSizeInBytes = 10 * 1024 * 1024

    const isImage = file.type.startsWith("image/")
    const types = file.type.split("/")
    if (!isImage || !["jpeg", "png", "gif", "jpg", "tiff", "webp"].includes(types[1])) {
      setMessage("Định dạng file ảnh không hợp lệ")
      return Upload.LIST_IGNORE
    }

    if (file.size >= maxSizeInBytes || (newFileList && newFileList.filter((file: RcFile) => file.size >= maxSizeInBytes).length >= 1)) {
      setMessage("Dung lượng ảnh không được vượt quá 10MB")
      return Upload.LIST_IGNORE
    }

    if ((newFileList && newFileList.length > 10) || fileList.length === 10) {
      setMessage("Số lượng file đính kèm không được vượt quá 10 ảnh")
      return Upload.LIST_IGNORE
    }
    setIsLoadingUpload(true)
  }

  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    const isFilesStatusUploading = newFileList.some((file) => file.status === "uploading")
    if (isFilesStatusUploading) {
      newFileList = newFileList.map((file) => ({
        ...file,
        status: "done",
      }))
    }
    if (newFileList.every((file) => file.status === "done")) {
      form.setFieldValue("images", newFileList)
      setFileList(newFileList)
    }
    setTimeout(() => setIsLoadingUpload(false), 400)
  }

  const reasonSelected = useMemo(() => selectedReasonProduct || selectedReason, [selectedReasonProduct, selectedReason])

  return (
    <>
      {!ticketResponse ? (
        <div className="h-screen overflow-y-auto bg-gray_50">
          <TitlePage title={"Tạo khiếu nại"} leftIcon={<FontAwesomeIcon icon={faAngleLeft} className={"text-[19px] text-gray_900 font-light"} onClick={() => window.history.back()} />} />
          <Form
            onFinish={handleFinishForm}
            rootClassName={css`
              .ant-form-item-label {
                padding-bottom: 0px;
              }
              .ant-form-item-explain-error {
                margin-top: 4px;
                font-size: 12px;
              }
            `}
            form={form}
            layout="vertical"
            className=""
            scrollToFirstError
          >
            <div className="pt-8 rounded-xl w-full ">
              <ImageAnt
                className="hidden"
                alt=""
                src={previewImage}
                hidden
                preview={{
                  visible: isPreviewImage,
                  onVisibleChange: (visible: boolean) => setIsPreviewImage(visible),
                }}
              />
              <div className="pb-2 w-screen mx-2">
                <span className="text-gray_900 font-medium">
                  Khiếu nại cho đơn
                  {orderCode && <span className="text-primary font-medium ml-1">#{orderCode}</span>}
                </span>
              </div>
              <div className="flex flex-col gap-y-4 rounded-xl bg-white p-2 mx-2">
                <Form.Item
                  className={classNames("m-0 !font-roboto")}
                  hidden={!!orderCode}
                  name={"relatedOrder"}
                  initialValue={orderCode}
                  label={<span className="text-xs text-gray_900 font-medium">Mã đơn hàng</span>}
                  rules={[
                    {
                      required: true,
                      message: "Mã đơn hàng không được để trống",
                    },
                  ]}
                >
                  <InputText disabled={!!orderCode} size="large" placeholder="Nhập mã đơn hàng" className="text-sm" autoFocus />
                </Form.Item>
                <Form.Item
                  name={"relatedProduct"}
                  className="mb-0"
                  label={
                    <div className="w-full flex items-start gap-1">
                      <span className="text-xs text-gray_900 font-medium">Mã sản phẩm</span>
                    </div>
                  }
                >
                  <InputText size="large" placeholder="Nhập mã sản phẩm" className="text-sm" />
                </Form.Item>
                <div className="flex flex-col gap-y-2">
                  <div>
                    <div className="flex justify-between " onClick={handleChangeOpenReasonDrawer}>
                      <div className="text-gray_600 text-xs">
                        <span className="mr-1 text-coral-red-500 font-simSun text-[14px] align-middle">*</span>Lý do khiếu nại
                      </div>
                      <div className="text-xs text-gray_300">
                        {reasonSelected ? <span className="text-xs text-gray_900">{reasonSelected!.name}</span> : "Chọn lý do"}
                        <FontAwesomeIcon icon={faAngleRight} className="text-gray_300 ml-1" />
                      </div>
                    </div>
                    {isSubmit && !selectedReason && !selectedReasonProduct && <div className="text-xs text-red_700">Lý do khiếu nại không được trống</div>}
                  </div>
                  {selectedReason?.code === "not_received" ||
                    (selectedReasonProduct?.code === "not_received" && (
                      <Form.Item
                        name={"notReceived"}
                        className="m-0"
                        label={
                          <div className="w-full flex items-start gap-1">
                            <span className="text-xs text-gray_900 font-medium">Số lượng còn thiếu</span>
                            <span className="text-gray_300 text-xs font-normal">(Nhập `0` nếu thiếu tất cả)</span>
                          </div>
                        }
                        rules={[
                          {
                            required: reasonSelected?.code === "not_received",
                            message: "Số lượng còn thiếu không được trống",
                          },
                          {
                            pattern: /^(0*[1-9]\d{0,3}|[1-9]\d{0,3}|0+)$/,
                            message: "Số lượng sản phẩm tối đa 9999",
                          },
                        ]}
                      >
                        <InputNumber decimalLength={0} autoFocus size="large" placeholder="Nhập số lượng còn thiếu" />
                      </Form.Item>
                    ))}
                </div>
                <div className="flex flex-col gap-y-2">
                  <div>
                    <div className="flex justify-between " onClick={handleChangeOpenSolutionDrawer}>
                      <div className="text-gray_600 text-xs">
                        <span className="mr-1 text-coral-red-500 font-simSun text-[14px] align-middle">*</span>Phương án xử lý
                      </div>
                      <div className="text-xs text-gray_300">
                        {selectedSolution ? <span className="text-xs text-gray_900">{selectedSolution!.name}</span> : " Chọn phương án xử lý"}
                        <FontAwesomeIcon icon={faAngleRight} className="text-gray_300 ml-1" />
                      </div>
                    </div>
                    {isSubmit && !selectedSolution && <div className="text-xs text-red_700">Phương án xử lý không được trống</div>}
                  </div>
                  {selectedSolution?.code === "compensate" && (
                    <Form.Item
                      name={"suggest"}
                      className="m-0"
                      label={
                        <div className="w-full flex items-start gap-1">
                          <span className="text-xs text-gray_900 font-medium">Số tiền đề xuất</span>
                        </div>
                      }
                      rules={[
                        {
                          required: true,
                          message: "Số tiền đề xuất không được trống",
                        },
                        () => ({
                          validator(_, value) {
                            const newValue = Number(value?.replace(",", "."))
                            if (newValue > 0) {
                              return Promise.resolve()
                            } else if (value) {
                              return Promise.reject(new Error("Số tiền đề xuất phải lớn hơn 0"))
                            }
                            return Promise.resolve()
                          },
                        }),
                      ]}
                    >
                      <InputPrice placeholder="Nhập số mong muốn" prefix="￥" size="large" autoFocus />
                    </Form.Item>
                  )}
                </div>
                <div>
                  <Form.Item
                    name={"description"}
                    className="m-0"
                    label={
                      <div className="w-full flex items-start gap-1">
                        <span className="text-xs font-medium text-gray_900">
                          Mô tả <span className="text-gray_300 text-xs font-normal">(Bắt buộc nếu chọn Lý do khác)</span>
                        </span>
                      </div>
                    }
                    rules={[
                      {
                        required: reasonSelected?.code === "other",
                        message: "Mô tả không được trống",
                      },
                    ]}
                  >
                    <InputTextArea placeholder="Nhập mô tả khiếu nại" rows={3} />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="rounded-xl flex flex-col mt-2 bg-white p-2 mx-2 mb-20">
              <Form.Item
                name="images"
                className="m-0"
                htmlFor=""
                label={
                  <div className="w-full">
                    <div className="flex items-center text-xs font-medium text-gray_900 gap-1">
                      Tải Ảnh
                      <FontAwesomeIcon
                        onClick={(e) => {
                          e.stopPropagation()
                          setIsOpenNotifition(!isOpenDrawerNotifition)
                        }}
                        icon={faCircleInfo}
                        className="text-gray_300 text-base font-normal"
                      />
                    </div>
                  </div>
                }
                rules={[
                  {
                    required: ["exchange_or_return", "delivered_wrong", "faulty_product"].includes(reasonSelected?.code || ""),
                    message: "Ảnh không được trống",
                  },
                ]}
              >
                <div className="text-gray_300 text-xs">(Bắt buộc tải file nếu chọn Phát hàng sai, lỗi/Đổi, trả hàng/Sản phẩm lỗi.)</div>
                {!isLoadingUpload ? (
                  <UploadCustom
                    className="mt-1"
                    accept="image/*"
                    listType="picture-card"
                    multiple
                    maxCount={10}
                    onPreview={onPreview}
                    fileList={fileList}
                    onChange={handleChange}
                    isHideShowSelect={fileList.length === 10}
                    beforeUpload={beforeUpload}
                    showUploadList={{
                      showPreviewIcon: true,
                      showRemoveIcon: true,
                      previewIcon: <FontAwesomeIcon className="text-white text-base" icon={faEye} />,
                      removeIcon: <FontAwesomeIcon className="text-white text-base" icon={faXmark} />,
                    }}
                    customRequest={({ onSuccess }) => {
                      onSuccess && onSuccess(undefined)
                    }}
                  >
                    {fileList.length > 10 ? null : <FontAwesomeIcon icon={faPlus} className="text-gray_600" />}
                  </UploadCustom>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {fileList.map((f, index) => (
                      <Skeleton.Avatar key={f.name + index} size={100} shape="square" className="[&>.ant-skeleton-avatar]:rounded" active />
                    ))}
                  </div>
                )}
              </Form.Item>
            </div>
            <div className={"border-t-[1px] p-4 bg-white border-neutral_300 fixed bottom-0 right-0 left-0 z-50 shadow-[0_-1px_6px_rgba(16,24,40,0.10)]"}>
              <Form.Item shouldUpdate labelCol={{ span: 8 }} className="mb-0">
                {() => (
                  <div className={`flex justify-between gap-4`}>
                    <Button onClick={() => router.back()} title="Huỷ bỏ" variant="tertiary" className={`h-10 text-base leading-5 font-normal !shadow-none`} block size="large" />
                    <Button
                      loading={isLoading}
                      htmlType="submit"
                      onClick={() => setIsSubmit(true)}
                      title="Tạo khiếu nại"
                      className={`h-10 text-base leading-5 font-normal !shadow-none`}
                      block
                      type="primary"
                      size="large"
                    />
                  </div>
                )}
              </Form.Item>
            </div>
          </Form>
          <DrawerSolution
            solutions={solutions as any}
            handleChangeOpenDrawer={handleChangeOpenSolutionDrawer}
            handleChangeSelectedSolution={handleChangeSelectedSolution}
            isOpen={isOpenDrawerSolution}
            selectedSolution={selectedSolution}
          />
          <DrawerReason
            reasons={newReasons as TReason[] | undefined}
            handleChangeOpenDrawer={handleChangeOpenReasonDrawer}
            handleChangeSelectedReason={handleChangeSelectedReason}
            isOpen={isOpenDrawerReason}
            selectedReason={!reasonProduct ? selectedReason : selectedReasonProduct}
          />
          <DrawerNotification handleChangeOpenDrawer={() => setIsOpenNotifition(!isOpenDrawerNotifition)} isOpen={isOpenDrawerNotifition} />
        </div>
      ) : (
        <SuccessCreateTicket ticketResponse={ticketResponse} />
      )}
    </>
  )
}
