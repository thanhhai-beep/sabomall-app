import { InputTextArea } from "../DesignSystem/Basic/InputTextarea"
import { Checkbox, Divider, Drawer } from "antd"
import classNames from "classnames"
import { map } from "lodash"
import Link from "next/link"
import { useEffect, useState } from "react"
import { CheckboxAntd } from "@component/DesignSystem/Basic/Checkbox"
import { drawerStyle } from "@component/Services/style"
import { faChevronRight, faMoneyCheckDollar, faXmark } from "@fortawesome/pro-light-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useServices } from "@/hook/draft-order/useService"
import { OrderView } from "@/type/Order"

const SAMPLE_REMARK = [
  "Tôi muốn quấn bọt khí cho đơn hàng",
  "Tôi muốn đóng gỗ cho đơn hàng",
  "Yêu cầu shop phát hàng ngay trong ngày",
  "Yêu cầu phát đủ số lượng đã đặt",
  "Giao hàng trong giờ hành chính",
]

export const Services = ({ services, onChangeService, onChangeRemark, order }: { services?: string[]; onChangeService?: (services: string[]) => void; onChangeRemark: any; order: OrderView }) => {
  const [open, setOpen] = useState(false)
  const [open2, setOpen2] = useState(false)
  const [serviceSelects, setServiceSelects] = useState<string[]>([])
  const { serviceGroups, serviceGroupsSelected } = useServices({ servicesSelected: services ?? [] })
  const [remark, setRemark] = useState(order.remark || "")

  useEffect(() => {
    if (open) {
      setServiceSelects(services ?? [])
    }
  }, [open, services])

  return (
    <div className="mb-2">
      {!order?.services?.every((s) => ["domestic_shipping"].includes(s)) && (
        <>
          <Divider className="bg-neutral_300 m-0" />
          <div className="my-2 pb-2 px-2">
            <div className="flex flex-row justify-between">
              <div className="text-xs text-gray_900">Dịch vụ đi kèm</div>
              {onChangeService && (
                <div onClick={() => setOpen(true)} className={classNames("text-xs text-gray_700 flex items-center gap-1")}>
                  {serviceGroupsSelected.length > 0 ? (
                    <span className="">
                      {serviceGroupsSelected.map(
                        (e) =>
                          (e.services?.length ?? 0) > 0 && (
                            <span key={e.code} className="">
                              {/* <div className="text-xs text-gray_600">{e.name}</div> */}
                              {e.services?.map((e) => {
                                return (
                                  <span key={e.code} className="text-xs">
                                    {e.name}
                                  </span>
                                )
                              })}
                            </span>
                          )
                      )}
                    </span>
                  ) : (
                    "Chọn"
                  )}
                  <FontAwesomeIcon icon={faChevronRight} className={classNames("text-gray_900 mt-0.5")} />
                </div>
              )}
            </div>
            <div className="bg-[#EEFBF6] rounded p-1 mt-2 w-fit">
              <Link href="https://help.sabomall.com/bieu-phi/co-cau-bieu-phi" target="_blank" className="text-xs text-green_900">
                <FontAwesomeIcon className="mr-2" icon={faMoneyCheckDollar} />
                Xem bảng giá phí dịch vụ
              </Link>
            </div>
            <Drawer rootClassName={drawerStyle} className="flex flex-coll" placement={"bottom"} closable={false} onClose={() => setOpen(false)} open={open} key={"bottom"}>
              <div className="w-full flex relative">
                <div className="font-semibold text-base mx-auto w-fit">Dịch vụ đi kèm</div>
                <FontAwesomeIcon onClick={() => setOpen(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
              </div>

              <div className=" flex flex-col gap-4 mt-4">
                {serviceGroups.map(
                  (g) =>
                    (g.servicesOption?.length ?? 0) > 0 && (
                      <div key={g.code} className="flex  flex-col gap-2">
                        <div className="text-sm font-semibold">{g.name}</div>
                        <div>
                          {g.servicesOption?.map((e) => {
                            const checked = serviceSelects?.includes(e.code)
                            if (g.single) {
                              return (
                                <CheckboxAntd
                                  key={g.code}
                                  checked={checked}
                                  onClick={() => {
                                    if (checked) {
                                      setServiceSelects(serviceSelects.filter((i) => i != e.code))
                                    } else {
                                      setServiceSelects([...serviceSelects.filter((i) => !g.servicesOption?.map((e) => e.code).includes(i)), ...[e.code]])
                                    }
                                  }}
                                  value={e.code}
                                >
                                  <span className={"text-[12px] text-gray_900 font-normal"}>{e.name}</span>
                                </CheckboxAntd>
                              )
                            } else {
                              return (
                                <Checkbox
                                  key={g.code}
                                  checked={checked}
                                  onChange={() => {
                                    if (checked) {
                                      setServiceSelects(serviceSelects.filter((i) => i != e.code))
                                    } else {
                                      setServiceSelects([...serviceSelects, ...[e.code]])
                                    }
                                  }}
                                >
                                  {e.name}
                                </Checkbox>
                              )
                            }
                          })}
                        </div>
                        <div className="text-xs text-gray_600 mt-2">Bạn có thể thay đổi dịch vụ đi kèm ngay cả khi đơn hàng đã được tạo nhưng chưa thanh toán thành công</div>
                      </div>
                    )
                )}
              </div>
              <button
                onClick={() => {
                  if (services?.toString() != serviceSelects?.toString()) {
                    setOpen(false)
                    onChangeService?.(serviceSelects)
                  }
                }}
                className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-4"
              >
                Xác nhận
              </button>
            </Drawer>
          </div>
        </>
      )}

      <Divider className="bg-neutral_300 m-0" />
      <div className="my-3 px-2">
        <div className="flex flex-row justify-between gap-6">
          <div className="text-xs text-gray_900 whitespace-nowrap">Ghi chú cho đơn hàng</div>
          <div onClick={() => setOpen2(true)} className={classNames("text-xs text-gray_700 flex items-center gap-1")}>
            <span className="line-clamp-1">{order?.remark || "Tuỳ chọn ghi chú"}</span>
            <FontAwesomeIcon icon={faChevronRight} className={classNames("text-gray_900 mt-0.5")} />
          </div>
        </div>
        <Drawer rootClassName={drawerStyle} className="flex flex-coll" placement={"bottom"} closable={false} onClose={() => setOpen2(false)} open={open2} key={"bottom"}>
          <div className="w-full flex relative">
            <div className="font-semibold text-base mx-auto w-fit">Ghi chú đơn hàng</div>
            <FontAwesomeIcon onClick={() => setOpen2(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
          </div>
          <div>
            <div className="mt-4">
              <InputTextArea value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Thêm ghi chú" className="" rows={5} />
              <div>
                <div className="my-3">Gợi ý</div>
                <div className="flex flex-wrap gap-2">
                  {map(SAMPLE_REMARK, (i, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setRemark(remark + (remark ? ", " : "") + i)
                      }}
                      color="#"
                      className="rounded-lg px-4 bg-gray_50 py-1 hover:bg-neutral_300 cursor-pointer shadow-none text-gray_700 text-xs font-roboto"
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              if (remark) {
                setOpen2(false)
                onChangeRemark?.(remark)
              }
            }}
            className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-4"
          >
            Hoàn tất ghi chú
          </button>
        </Drawer>
      </div>
    </div>
  )
}
