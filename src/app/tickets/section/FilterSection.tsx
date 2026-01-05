import { styledTag } from "../container/style"
import { DatePicker, Divider, Form, Input } from "antd"
import classNames from "classnames"
import dayjs from "dayjs"
import { useSearchParams } from "next/navigation"
import React, { useEffect } from "react"
import { css } from "@emotion/css"
import { faArrowRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import useQueryParams from "@/hook/useQueryParams"
import { SolutionTicket, StatusTicket, TicketQueryAll } from "@/type/Ticket"

interface Props {
  isShowDrawer: boolean
  onClose: () => void
  solutions: SolutionTicket[]
  statuses: StatusTicket[]
}

export const FilterTicketSection: React.FC<Props> = ({ isShowDrawer, onClose, solutions, statuses }) => {
  const [formRef] = Form.useForm()
  const searchParams = useSearchParams()
  const { setQueryParams } = useQueryParams<TicketQueryAll>()

  useEffect(() => {
    formRef.setFieldsValue({
      ...Object.fromEntries(searchParams.entries()),
      publicStates: searchParams?.get("publicStates") ? searchParams?.get("publicStates")?.split(",") : [],
      solutionCode: searchParams?.get("solutionCode") ? searchParams?.get("solutionCode")?.split(",") : [],
      createdAtFrom: searchParams?.get("createdAtFrom") ? dayjs(searchParams?.get("createdAtFrom")) : "",
      createdAtTo: searchParams?.get("createdAtTo") ? dayjs(searchParams?.get("createdAtTo")) : "",
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const publicStates = Form.useWatch("publicStates", formRef)
  const solution = Form.useWatch("solutionCode", formRef)
  const createdAtFrom = Form.useWatch("createdAtFrom", formRef)

  return (
    <Drawer
      open={isShowDrawer}
      title={<div className={"text-[16px] text-gray_900 font-semibold mb-[16px]"}>Bộ lọc</div>}
      placement={"bottom"}
      showCloseIcon={true}
      closeIconClassName={"text-gray_600 text-sm right-0"}
      height={"auto"}
      onClose={() => onClose()}
      className={classNames(
        css({
          ".ant-drawer-body": {
            padding: "8px 0 !important",
          },
        })
      )}
    >
      <Form
        onFinish={(values: any) => {
          setQueryParams({
            ...values,
            ...(values?.publicStates && {
              publicStates: values?.publicStates?.join(","),
            }),
            ...(values?.solutionCode && {
              solutionCode: values?.solutionCode?.join(","),
            }),
            ...(values?.createdAtFrom && {
              createdAtFrom: dayjs(values?.createdAtFrom).startOf("day"),
            }),
            ...(values?.createdAtTo && {
              createdAtTo: dayjs(values?.createdAtTo).endOf("day"),
            }),
          })
          onClose()
        }}
        form={formRef}
        layout="vertical"
      >
        <div className="mx-2">
          <div>
            <Form.Item name="publicStates" noStyle></Form.Item>
            <p className="m-0 mb-2 text-sm font-medium text-gray_900 text-left">Trạng thái</p>
            <div className="flex flex-wrap gap-2">
              {statuses?.map((item) => (
                <div
                  onClick={() => {
                    let newStatus = []
                    if (publicStates.includes(item?.code)) {
                      newStatus = publicStates.filter((iFil: string) => iFil !== item?.code)
                    } else {
                      newStatus = [...(publicStates || []), item?.code]
                    }
                    formRef.setFieldsValue({
                      publicStates: newStatus,
                    })
                  }}
                  key={item?.code}
                  className={styledTag(publicStates?.includes(item?.code))}
                >
                  {item?.name}
                </div>
              ))}
            </div>
          </div>
          <Form.Item name="code" label={<span className="text-sm font-medium text-gray_900">Mã khiếu nại</span>} className="mt-6">
            <Input className="rounded-xl" placeholder="Nhập mã khiếu nại" onBlur={(e) => formRef.setFieldValue("code", e.target.value.trim())} />
          </Form.Item>
          <Form.Item name="relatedOrder" label={<span className="text-sm font-medium text-gray_900">Mã đơn hàng</span>} className="mt-6">
            <Input className="rounded-xl" placeholder="Nhập mã đơn hàng" onBlur={(e) => formRef.setFieldValue("relatedOrder", e.target.value.trim())} />
          </Form.Item>
          <div className="mt-6">
            <p className="m-0 mb-2 text-sm font-medium text-gray_900 text-left">Thời gian tạo khiếu nại</p>
            <div className="flex items-start gap-x-2">
              <Form.Item name="createdAtFrom" label="" className="w-1/2">
                <DatePicker
                  allowClear
                  inputReadOnly={true}
                  format="DD/MM/YYYY"
                  className="rounded-xl w-full"
                  placeholder="Từ ngày"
                  onChange={(e) => {
                    if (!e) {
                      formRef.setFieldValue("createdAtTo", "")
                    }
                  }}
                />
              </Form.Item>
              <FontAwesomeIcon icon={faArrowRight} className="text-xs text-gray_300 mt-2" />
              <Form.Item
                className={`w-1/2 ${classNames(
                  css({
                    ".ant-form-item-explain-error": {
                      fontSize: "10px",
                    },
                  })
                )}`}
                name="createdAtTo"
                label=""
                rules={createdAtFrom ? [{ required: true, message: "Vui lòng chọn ngày kết thúc trước khi tìm kiếm" }] : []}
              >
                <DatePicker
                  allowClear
                  inputReadOnly={true}
                  disabled={!createdAtFrom}
                  disabledDate={(current: any) => current && current < dayjs(createdAtFrom)}
                  format="DD/MM/YYYY"
                  className="rounded-xl w-full"
                  placeholder="Đến ngày"
                />
              </Form.Item>
            </div>
          </div>
          <div>
            <Form.Item name="solutionCode" noStyle></Form.Item>
            <p className="m-0 mb-2 text-sm font-medium text-gray_900 text-left">Phương án xử lý</p>
            <div className="flex flex-wrap gap-2">
              {solutions?.map((item) => (
                <div
                  onClick={() => {
                    let newSolution = []
                    if (solution.includes(item?.code)) {
                      newSolution = solution.filter((iFil: string) => iFil !== item?.code)
                    } else {
                      newSolution = [...(solution || []), item?.code]
                    }
                    formRef.setFieldsValue({
                      solutionCode: newSolution,
                    })
                  }}
                  key={item?.code}
                  className={styledTag(solution?.includes(item?.code))}
                >
                  {item?.name}
                </div>
              ))}
            </div>
          </div>
        </div>
        <Divider className="m-0 mt-6" />
        <div className="flex gap-x-2 mt-4 mx-2">
          <Button
            size="large"
            onClick={() => {
              formRef.resetFields()
              setQueryParams({
                page: 0,
                size: 10,
                publicStates: "",
                code: "",
                relatedOrder: "",
                solutionCode: "",
                createdAtFrom: "",
                createdAtTo: "",
              })
              onClose()
            }}
            variant="text"
            title="Đặt lại"
            className="w-full"
          />
          <Button size="large" htmlType="submit" variant="primary" title="Áp dụng" className="w-full" />
        </div>
      </Form>
    </Drawer>
  )
}
