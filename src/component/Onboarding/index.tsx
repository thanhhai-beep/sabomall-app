"use client"

import { Button, Checkbox, Form, Input, Modal, message } from "antd"
import type { FormProps } from "antd"
import dayjs from "dayjs"
import { filter, map } from "lodash"
import { useCookies } from "next-client-cookies"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useGetCategoriesInterested, useSubmitCategoriesInterested } from "@/hook/useOnboarding"
import { useGetStoreInfo } from "@/hook/useSapoStore"
import { useAppStore } from "@/stores/appStore"
import classNames from "classnames"
import { onboardingCss } from "./style"

export const Onboarding = () => {
  const MAX_OPEN_TIMES = 3
  const [form] = Form.useForm()
  const [openModal, setOpenModal] = useState(false)
  const cookies = useCookies()
  const [openCount, setOpenCount] = useState(0)
  const timeRef = useRef<NodeJS.Timeout | null>(null)
  const pathnameNotShow = ["/authentication", "/sapo", "/login", "/open-id", "/logout", "/signup", "/register"]
  const pathname = usePathname()
  const { data: categories } = useGetCategoriesInterested()
  const submitInterested = useSubmitCategoriesInterested()
  const { data: storeInfo, refetch } = useGetStoreInfo(pathnameNotShow.includes(pathname) ? false : true)
  const  setInterested = useAppStore(state => state.setInterested)
  const interested = useAppStore(state => state.interested) 
  const clearTime = useRef<any>(null)
  const [loading, setLoading] = useState(false)

  const showModal = () => {
    const time = cookies?.get("timeInterested") ? dayjs(cookies?.get("timeInterested")) : null
    let count = Number(cookies?.get("countInterested") || 0)
    setOpenCount(count)
    let isCurrentDate = false
    if (!time) isCurrentDate = true
    else {
      isCurrentDate = dayjs().isAfter(time.add(5, "minute"))
      if (dayjs().isAfter(time, "day")) {
        count = 0
        setOpenCount(0)
      }
    }
    if (count < MAX_OPEN_TIMES && isCurrentDate && !interested) {
      clearTime.current = setTimeout(() => {
        setOpenModal(true)
        setOpenCount((prevCount) => prevCount + 1)
      }, 5000)
    } else if (count < MAX_OPEN_TIMES && time && !dayjs().isAfter(time.add(5, "minute")) && !interested) {
      const nimiTime = (1000 * 60 * 5) - dayjs().diff(time)
      clearTime.current = setTimeout(() => {
        setOpenModal(true)
        setOpenCount((prevCount) => prevCount + 1)
      }, nimiTime)
    }
  }

  useEffect(() => {
    return clearTimeout(clearTime.current)
  }, [])

  useEffect(() => {
    if (pathnameNotShow.includes(pathname)) {
      clearTimeout(clearTime.current)
      setOpenModal(false)
    } else if (storeInfo) {
      setInterested(storeInfo.isUpdatedCateInterested)
      if (!openModal && !storeInfo.isUpdatedCateInterested) {
        cookies?.set("interested", "false", { sameSite: "None", secure: true, expires: 30 })
        showModal()
      } else if (storeInfo.isUpdatedCateInterested) {
        cookies?.set("interested", "true", { sameSite: "None", secure: true, expires: 30 })
      }
    } 
    // eslint-disable-next-line
  }, [storeInfo, pathname, openModal])

  useEffect(() => {
    if (openCount >= 3 && timeRef?.current) {
      clearTimeout(timeRef.current)
    }
  }, [openCount, timeRef])

  useEffect(() => {
    if (categories) {
      form.setFieldValue("items", categories)
    }
    // eslint-disable-next-line
  }, [categories])

  const handleCloseModal = (value: boolean) => {
    cookies?.set("interested", "false", { sameSite: "None", secure: true, expires: 30 })
    cookies?.set("countInterested", String(openCount), { sameSite: "None", secure: true, expires: 30 })
    cookies?.set("timeInterested", dayjs().toISOString(), { sameSite: "None", secure: true, expires: 30 })
    setInterested(false)
    setOpenModal(value)
    clearTime.current = setTimeout(
      () => {
        if (openCount < MAX_OPEN_TIMES) {
          setOpenModal(true)
          setOpenCount((prevCount) => prevCount + 1)
        }
      },
      1000 * 60 * 5
    )
  }

  const onFinish: FormProps<any>["onFinish"] = (values) => {
    setLoading(pre => !pre)
    const data = filter(values.items, { checked: true })
    if (data.length) {
      if (timeRef.current) {
        clearInterval(timeRef.current)
      }
      const params: string[] = map(data, (item) => item.categoryId)
      submitInterested
        .mutateAsync(params)
        .then(() => {
          refetch()
          cookies?.set("interested", "true", { sameSite: "None", secure: true, expires: 30 })
          cookies?.set("countInterested", String(3), { sameSite: "None", secure: true, expires: 30 })
          cookies?.set("timeInterested", dayjs().toISOString(), { sameSite: "None", secure: true, expires: 30 })
          setInterested(true)
          setOpenModal(false)
        })
        .catch(() => {
          message.info("Có lỗi xảy ra vui lòng thử lại")
        }).finally(() => {
          setLoading(pre => !pre)
        })
    } else {
      message.error("Bạn phải chọn ít nhất một mặt hàng quan tâm!")
      setLoading(pre => !pre)
    }
  }

  return (
    <>
      <Modal
        title={<h3 className="my-0 2xl:text-xl">Cho chúng tôi biết ngành hàng bạn đang quan tâm để được giới thiệu nguồn cung chính xác</h3>}
        centered
        open={openModal}
        onCancel={() => handleCloseModal(false)}
        footer={null}
        maskClosable={false}
        classNames={{ header: "pr-6" }}
      >
        <div className="pt-4">
          <Form name="basic" onFinish={onFinish} autoComplete="off" form={form} className={classNames(onboardingCss)}>
            <div className="max-h-[65vh] overflow-y-auto">
              <Form.List name="items">
                {(fields) => (
                  <>
                    {fields.map((field, name) => (
                      <Form.Item key={field.key} noStyle>
                        <Form.Item noStyle name={[name, "checked"]} valuePropName="checked">
                          <Checkbox className="bg-gray-100 rounded px-4 py-2 mb-3 w-full flex flex-row-reverse">
                            {/* <Image src={AVATAR_SHOP_DEFAULT} alt={""} height={40} width={40} className="rounded-xl object-cover" /> */}
                            <span className="2xl:text-xl">{categories ? categories[name]?.name : ""}</span>
                          </Checkbox>
                        </Form.Item>
                        <Form.Item noStyle name={[name, "categoryId"]} hidden={true}>
                          <Input />
                        </Form.Item>
                      </Form.Item>
                    ))}
                  </>
                )}
              </Form.List>
            </div>
            <Form.Item className="flex justify-center pt-6">
              <Button type="primary" htmlType="submit" className="h-[40px] px-6" loading={loading}>
                Hoàn thành
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Modal>
    </>
  )
}
