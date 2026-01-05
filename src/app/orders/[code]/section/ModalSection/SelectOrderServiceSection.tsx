import { Checkbox, Col, Form, Radio, Row } from "antd"
import { filter, first, groupBy, isEmpty, map, uniqBy } from "lodash"
import React, { useEffect, useMemo, useState } from "react"
import { css } from "@emotion/css"
import { useMessageNotification } from "@hook/useMessageNotification"
import { useUpdateDetailOrderM26 } from "@hook/useOrder"
import { useGetTenantCurrentM1 } from "@hook/useTenant"
import { useQueryClient } from "@tanstack/react-query"
import { LocationView } from "@type/Address"
import { flattenLocation } from "@util/Common"

interface IProps {
  setIsOpen: (state: boolean) => void
  orderDetail: any
  dataService: any
  address: any
}

export const SelectOrderServiceSection = (props: IProps) => {
  const [formRef] = Form.useForm()
  const { data: tenantCurrentM1Response } = useGetTenantCurrentM1()
  const callUpdateOrderM26 = useUpdateDetailOrderM26()
  const flattenedLocations = flattenLocation(props?.address?.location)
  const countryCode = flattenedLocations.find((el: LocationView) => el.type === "COUNTRY")?.code
  const [disable, setDisable] = useState(false)
  const { setMessage } = useMessageNotification()
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!isEmpty(props?.orderDetail) && !isEmpty(props?.dataService)) {
      const services: string = props?.orderDetail?.services || []
      const oldServices = filter(props?.dataService as any, (item: any) => services?.includes(item?.code))
      const groupOldService = !isEmpty(oldServices) ? groupBy(oldServices || [], (item: any) => item?.serviceGroup?.code) : {}
      let finalObj: any = {}
      if (!isEmpty(groupOldService)) {
        for (const property in groupOldService) {
          if (!isEmpty(groupOldService[property])) {
            finalObj = {
              ...finalObj,
              [property]: groupOldService[property][0]?.serviceGroup?.single ? [first(groupOldService[property])?.code] : map(groupOldService[property] || [], "code"),
            }
          }
        }
      }

      formRef.setFieldsValue({
        percent: props?.orderDetail?.depositOnDemand,
        ...finalObj,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props?.orderDetail, props?.dataService])

  const changeService = (allValues: any) => {
    setDisable(true)
    const percent = allValues?.percent || 100
    const allServices: any[] = []
    delete allValues?.percent
    const valueServices: string[] = Object.values(allValues) || []
    if (!isEmpty(valueServices)) {
      valueServices?.forEach((item: any) => {
        if (!isEmpty(item)) {
          item?.forEach((iSmall: any) => {
            allServices.push(iSmall)
          })
        }
      })
    }

    const finalService = countryCode === "VN" ? [...allServices, "standard_shipping"] : [...allServices, "domestic_shipping"]
    callUpdateOrderM26
      .mutateAsync({
        code: props?.orderDetail?.code,
        body: {
          addressId: props?.orderDetail?.addressId,
          code: props?.orderDetail?.code,
          services: !isEmpty(finalService) ? finalService : [],
          depositOnDemand: percent,
          remark: props?.orderDetail?.remark,
        },
      })
      .then((result: any) => {
        if (!isEmpty(result)) {
          setMessage("Cập nhật thành công")
          setDisable(false)
          props?.setIsOpen(false)
          queryClient.invalidateQueries({ queryKey: ["useGetDetailOrderNewM26"] })
        }
      })
  }

  const customService = useMemo(() => {
    if (!isEmpty(props?.dataService)) {
      const serviceClient = !isEmpty(props?.dataService) ? filter(props?.dataService, (iFil: any) => !iFil?.onlyStaff && !iFil?.serviceGroup?.domestic) : []
      let finallyService: any = []
      const groupWithChildService = groupBy(serviceClient || [], (item: any) => item?.serviceGroup?.code)
      const groupService: any[] = (serviceClient as any[])?.map((item: any) => item?.serviceGroup)
      const uniqGroup = uniqBy(groupService, "code")
      if (!isEmpty(uniqGroup)) {
        finallyService = uniqGroup
          // ?.filter((iFil) => !['shipping_group', 'domestic_group']?.includes(iFil?.code))
          .map((item) => ({
            ...item,
            children: groupWithChildService[item?.code],
          }))
      }

      return finallyService
    }
    return []
  }, [props?.dataService])

  const percentService = useMemo(() => {
    if (!isEmpty(tenantCurrentM1Response?.data)) {
      return (tenantCurrentM1Response?.data as any)?.tenantConfig?.orderConfig?.depositPercentage
    }
    return []
  }, [tenantCurrentM1Response?.data])

  return (
    <>
      <Form form={formRef} layout={"horizontal"} onFinish={changeService}>
        {customService?.map((item: any) => (
          <Row key={item?.id} className={`flex mb-6 items-center ${!item?.required ? "visible" : "invisible h-0"}`}>
            <Form.Item name={item?.code} hidden />
            <Col span={24} className="text-[14px] text-[#1A1A1A] font-[590] leading-[14px] mb-2">
              {item?.name}
            </Col>
            <Col span={24}>
              <Form.Item key={item?.code} noStyle shouldUpdate={(pre: any, next: any) => pre[item?.code] !== next[item?.code]}>
                {({ getFieldValue }: any) => {
                  return (
                    <Checkbox.Group
                      className={css`
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                      `}
                      disabled={countryCode === "CN"}
                      value={getFieldValue(item?.code) || []}
                      onChange={(values) => {
                        formRef.setFieldValue(item?.code, values)
                      }}
                      options={
                        !isEmpty(item?.children)
                          ? item?.children?.map((iSmall: any) => ({
                              label: iSmall?.name,
                              value: iSmall?.code,
                              key: iSmall?.code,
                            }))
                          : []
                      }
                    />
                  )
                }}
              </Form.Item>
            </Col>
          </Row>
        ))}

        <Form.Item
          label="Thanh toán trước"
          name="percent"
          className={css`
            padding: 0 !important;
            line-height: 14px !important;
            margin-bottom: 8px !important;

            label {
              padding: 0 !important;
              line-height: 14px !important;
              font-size: 14px !important;
              font-weight: 590 !important;
              height: auto !important;
            }

            .ant-form-item-control-input {
              min-height: auto !important;
              .ant-radio-group {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
              }
            }
          `}
        >
          <Radio.Group disabled={countryCode === "CN"}>
            {!isEmpty(percentService) &&
              percentService?.map((percent: number) => (
                <Radio
                  key={percent}
                  value={percent}
                  className={css({
                    span: {
                      fontSize: "12px !important",
                      fontWeight: "400 !important",
                      lineHeight: "18px !important",
                      color: "#1A1A1A !important",
                    },
                  })}
                >
                  {percent}%
                </Radio>
              ))}
          </Radio.Group>
        </Form.Item>

        <button type={"submit"} className="text-sm text-white rounded-lg bg-primary w-full h-[38px] mt-10 mb-2" disabled={callUpdateOrderM26.isPending || disable}>
          Xác nhận
        </button>
      </Form>
    </>
  )
}
