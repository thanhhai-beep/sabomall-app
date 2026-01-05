import { HeaderSection } from "./HeaderSection"
import { ListNotificationSection } from "./ListNotificationSection"
import { Badge, Divider, Switch, TabsProps } from "antd"
import { every, isEqual, map } from "lodash"
import { useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { OrderTabs } from "@/app/orders/container/style"
import { Button } from "@/component/DesignSystem/Basic"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { useGetInfoNotifications, useGetUnreadCountNotifications, useUpdateSettingNotifications } from "@/hook/useNotifications"
import useQueryParams from "@/hook/useQueryParams"
import { InfoNotifications } from "@/type/Notifications"

type Props = {
  logged: boolean
}

export const TabNotifications: React.FC<Props> = ({ logged }) => {
  const { setQueryParams } = useQueryParams<{
    type?: string
  }>()

  const type = useSearchParams()
  const [activeTab, setActiveTab] = useState<string>("")
  const [isSetting, setIsSetting] = useState(false)
  const [arrayNotifications, setArrayNotification] = useState<InfoNotifications[]>([])
  const [checkedAll, setCheckedAll] = useState(false)
  const { data: dataSetting, refetch: refetchDataSetting } = useGetInfoNotifications()
  const { mutate: mutateSetting } = useUpdateSettingNotifications()

  const { data: dataCount } = useGetUnreadCountNotifications(logged)
  const defaultDataConfig = useRef<InfoNotifications[]>([])

  useEffect(() => {
    if (dataSetting) {
      setArrayNotification(dataSetting)
      defaultDataConfig.current = JSON.parse(JSON.stringify(dataSetting))
    }
    if (isSetting) {
      refetchDataSetting()
    }
  }, [dataSetting, refetchDataSetting, isSetting])

  useEffect(() => {
    if (arrayNotifications) {
      const temp: InfoNotifications[] = { ...arrayNotifications }
      let checkAll = true
      for (const key in temp) {
        const check = every(temp[key]?.configs, (item: { enable: boolean }) => item.enable)
        if (!check) {
          checkAll = false
          break
        }
      }
      setCheckedAll(checkAll)
    }
  }, [arrayNotifications])

  const handleSwitch = (value: boolean, topicCode: string) => {
    const temp: InfoNotifications[] = { ...arrayNotifications }
    for (const key in temp) {
      temp[key]?.configs?.forEach((item: { topicCode: string; enable: boolean }) => {
        if (item.topicCode === topicCode) {
          item.enable = value
        }
      })
    }
    setArrayNotification(temp)
  }

  const handleSwitchAll = (value: boolean) => {
    setCheckedAll(value)
    const temp: InfoNotifications[] = { ...arrayNotifications }
    for (const key in temp) {
      temp[key]?.configs?.forEach((item: { enable: boolean }) => {
        item.enable = value
      })
    }
  }

  const handleSave = () => {
    const infoNotiUpdate: any = []
    map(arrayNotifications, (item, index) => {
      map(item?.configs, (item, configIndex) => {
        const originalConfig = defaultDataConfig.current[index]?.configs[configIndex]
        if (!isEqual(originalConfig, item)) {
          infoNotiUpdate.push({
            topic: item?.topicCode,
            enable: item?.enable,
            channel: item?.channelCode,
          })
        }
      })
    })
    mutateSetting(infoNotiUpdate)

    setIsSetting(false)
  }

  const renderLabel = (title: string, count?: number) => (
    <div className={"flex items-center text-gray_300 gap-1"}>
      {`${title} `}{" "}
      {Number(count) > 0 && (
        <Badge style={{ minWidth: "1.25rem", backgroundColor: "#B1B1B1", height: "16px", lineHeight: "16px", fontSize: "10px" }} className="mr-1 z-[900]" overflowCount={99} count={count} />
      )}
    </div>
  )

  const items: TabsProps["items"] = [
    {
      key: "",
      label: renderLabel("Tất cả", dataCount),
      children: <ListNotificationSection />,
    },
    {
      key: "ORDER",
      label: renderLabel("Đơn hàng"),
      children: <ListNotificationSection />,
    },
    {
      key: "CLAIM",
      label: renderLabel("Khiếu nại"),
      children: <ListNotificationSection />,
    },
  ]

  const handleTabChange = (key: string) => {
    setActiveTab(key)
    setQueryParams({ type: key })
  }

  useEffect(() => {
    if (type.get("type")) {
      setActiveTab(type.get("type")!)
    } else {
      setActiveTab("")
    }
  }, [type])

  return (
    <div>
      <HeaderSection setIsSetting={setIsSetting} />
      <div className="mt-10 no-scrollbar">
        <OrderTabs
          items={items}
          activeKey={activeTab}
          onChange={handleTabChange}
          tabBarStyle={{ marginBottom: 0, height: "48px", position: "sticky", top: "40px", backgroundColor: "#f6f6f6", zIndex: "50" }}
        />
      </div>
      <Drawer onClose={() => setIsSetting(false)} showCloseIcon open={isSetting} placement="bottom" title={<span className="text-sm text-gray_900 font-semibold">Cài đặt thông báo</span>}>
        <div className="text-xs text-gray_600 my-4 text-left">Bật để cho phép SaboMall gửi thông báo đến bạn</div>
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between">
            <span className="text-gray_900 text-sm font-normal">Tất cả thông báo</span>
            <Switch checked={checkedAll} size="small" onChange={handleSwitchAll} />
          </div>

          {map(arrayNotifications, (item, index) => {
            if (item?.configs?.length > 0) {
              return (
                <div key={index} className="flex flex-col gap-2">
                  <Divider className="m-0" />
                  <div className="flex flex-col gap-2">
                    <span className="text-gray_900 text-sm font-normal text-left">{item?.topicParent}</span>
                    {map(item?.configs, (item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-gray_700 text-xs">{item.topicName}</span>
                        <Switch checked={item.enable} size="small" onChange={(value) => handleSwitch(value, item.topicCode)} />
                      </div>
                    ))}
                  </div>
                </div>
              )
            }
          })}
        </div>
        <Button className="w-full mt-4" size="large" type="primary" title="Lưu" onClick={handleSave} />
      </Drawer>
    </div>
  )
}
