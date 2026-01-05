import { Drawer } from "antd"
import { filter, groupBy, isEmpty, uniqBy } from "lodash"
import React, { useEffect, useMemo, useState } from "react"
import { SelectOrderServiceSection } from "@app/orders/[code]/section/ModalSection/SelectOrderServiceSection"
import { drawerStyle } from "@app/orders/[code]/section/style"
import { faXmark } from "@fortawesome/pro-light-svg-icons"
import { faAngleRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useGetOrderServices } from "@hook/useCategories"

interface IProps {
  orderDetail: any
  address: any
  setCheckService?: (value: boolean) => void
}

export const ServicesSection = (props: IProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const { data: orderServicesResponse } = useGetOrderServices()
  const dataService = orderServicesResponse?.data

  const orderServicesAndChildren = useMemo(() => {
    if (!isEmpty(dataService)) {
      const serviceClient = !isEmpty(dataService) ? filter(dataService, (iFil: any) => !iFil?.onlyStaff && !iFil?.serviceGroup?.domestic) : []
      let finallyService: any = []
      const groupWithChildService = groupBy(serviceClient || [], (item: any) => item?.serviceGroup?.code)
      const groupService: any[] = (serviceClient as any[])?.map((item: any) => item?.serviceGroup)
      const uniqGroup = uniqBy(groupService, "code")
      if (!isEmpty(uniqGroup)) {
        finallyService = uniqGroup
          // ?.filter((iFil) => !['shipping_group', 'domestic_group']?.includes(iFil?.code))
          .map((item) => ({
            ...item,
            children: groupWithChildService[item?.code]?.filter((iChild: any) => props?.orderDetail?.services?.includes(iChild?.code)),
          }))
          .filter((item) => !isEmpty(item?.children))
      }

      return finallyService
    }
    return []
  }, [dataService, props?.orderDetail])

  useEffect(() => {
    if (!isEmpty(orderServicesAndChildren)) {
      props?.setCheckService?.(true)
    }
  }, [orderServicesAndChildren, props])

  return (
    <div className={"bg-white w-full p-2"}>
      <div className={"flex gap-1 text-sm font-[510] items-center"}>
        <p className={"text-[#1A1A1A] m-0 grow"}>Dịch vụ đi kèm</p>

        {props?.orderDetail?.status === "NEW" ? (
          <div className={"flex text-[#B1B1B1]"} onClick={() => setIsOpen(true)}>
            <p className={" text-xs leading-[16px] m-0 font-[400]"}>{props?.orderDetail?.status === "NEW" && !isEmpty(orderServicesAndChildren) ? "Thay đổi" : "Chọn dịch vụ đi kèm"}</p>
            <FontAwesomeIcon icon={faAngleRight} className={"w-4 h-4"} />
          </div>
        ) : isEmpty(orderServicesAndChildren) ? (
          <p className={"m-0 text-[#1A1A1A] font-[400] text-[12px] leading-5"}>Đơn hàng không sử dụng dịch vụ đi kèm</p>
        ) : (
          <></>
        )}
      </div>

      {!isEmpty(orderServicesAndChildren) ? (
        <div className={"mt-2 flex flex-col gap-3"}>
          {orderServicesAndChildren?.map((service: any, index: number) => (
            <div className={"flex justify-between"} key={index}>
              <p className={"text-[12px] leading-5 text-[#7D7E7E] m-0"}>{service?.name}</p>
              <div>
                {service?.children?.map((child: any, i: number) => (
                  <p key={i} className={"text-[12px] leading-5 text-[#1A1A1A] m-0"}>
                    {child?.name}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : props?.orderDetail?.status === "NEW" ? (
        <div className={"mt-2 border-[1px] border-[#377DBD] border-solid rounded-[12px] p-2 w-full bg-[#DBEDFE]"}>
          <p className={"text-[12px] leading-5 text-[#377DBD] m-0"}>Bạn có thể sử dụng dịch vụ đi kèm để đảm bảo tận hưởng trải nghiệm mua sắm thoải mái và an toàn!</p>
        </div>
      ) : (
        <></>
      )}

      <Drawer rootClassName={drawerStyle} className="flex flex-coll" placement={"bottom"} closable={false} onClose={() => setIsOpen(false)} open={isOpen} key={"bottom"}>
        <div className="w-full flex relative mb-4">
          <div className="font-semibold text-base mx-auto w-fit">Dịch vụ đi kèm</div>
          <FontAwesomeIcon onClick={() => setIsOpen(false)} className=" absolute top-0 bottom-0 my-auto  right-0 text-[20px] text-gray_300" icon={faXmark} />
        </div>

        <SelectOrderServiceSection address={props?.address} setIsOpen={setIsOpen} orderDetail={props?.orderDetail} dataService={dataService} />
      </Drawer>
    </div>
  )
}
