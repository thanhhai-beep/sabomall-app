import { Col, Empty, Form, Select } from "antd"
import { isEmpty } from "lodash"
import React, { useEffect } from "react"
import { FloatLabel } from "@component/DesignSystem/Basic/FloatLabel"
import { InputTextAddress, SelectAddress } from "@component/SelectLocation/style"
import { useSelectLocation } from "@component/SelectLocation/useSelectLocation"
import { checkPhone, filterOption, filterSort } from "@util/Common"

interface IProps {
  formRef: any
  location: {
    country?: string
    province?: string
    locationLevel1?: string
    locationLevel2?: string
    locationLevel3?: string
    detail?: string
  }
  requireLocation?: {
    country: boolean
    province: boolean
    locationLevel1: boolean
    locationLevel2: boolean
    locationLevel3: boolean
    detail: boolean
  }
  onShouldUpdate?: any
  displayLocation?: {
    country: boolean
  }
  checkLocationLevel3?: (value: boolean) => void
}

export const SelectLocation: React.FC<IProps> = ({
  formRef,
  location,
  onShouldUpdate,
  requireLocation = { country: true, province: true, locationLevel1: true, locationLevel2: true, locationLevel3: true, detail: true },
  displayLocation = { country: false },
  checkLocationLevel3,
}) => {
  const { setLocationParams, locationSuggest, loadingLocation } = useSelectLocation(formRef, location)

  useEffect(() => {
    if (checkLocationLevel3)
      if (isEmpty(locationSuggest?.locationLevel3)) {
        checkLocationLevel3(false)
      } else {
        checkLocationLevel3(true)
      }
  }, [locationSuggest, checkLocationLevel3])

  return (
    <>
      {displayLocation?.country && (
        <Col span={24}>
          <Form.Item noStyle shouldUpdate={onShouldUpdate ? onShouldUpdate : (pre: any, next: any) => pre.dependency !== next.dependency}>
            {() => (
              <FloatLabel label={"Quốc gia"} value={formRef.getFieldValue("country")} className={"!mb-4"}>
                <Form.Item
                  name="country"
                  rules={
                    requireLocation?.country
                      ? [
                          {
                            required: true,
                            message: "Tên quốc gia không được để trống",
                          },
                        ]
                      : []
                  }
                >
                  <SelectAddress
                    showSearch
                    allowClear
                    loading={loadingLocation.countries}
                    getPopupContainer={(trigger) => trigger.parentNode}
                    optionFilterProp="children"
                    notFoundContent={<Empty />}
                    filterOption={(input: any, option: any) => filterOption(input, option)}
                    filterSort={(optionA: any, optionB: any) => filterSort(optionA, optionB)}
                    onChange={(e) => {
                      formRef.setFieldsValue({
                        country: e ?? "",
                        province: "",
                        locationLevel1: "",
                        locationLevel2: "",
                        locationLevel3: "",
                      })

                      const phoneValue = formRef.getFieldValue("phone")
                      const country = locationSuggest?.countries?.find((el: any) => el.code === e)?.code

                      if (!isEmpty(phoneValue)) {
                        if (!checkPhone(phoneValue, country))
                          formRef.setFields([
                            {
                              name: "phone",
                              errors: ["Số điện thoại không đúng định dạng"],
                            },
                          ])
                        else
                          formRef.setFields([
                            {
                              name: "phone",
                              errors: null,
                            },
                          ])
                      }

                      if (e)
                        setLocationParams((prevState: any) => ({
                          ...prevState,
                          countryCode: e.toString(),
                          provinceCode: "",
                          locationLevel1Code: "",
                          locationLevel2Code: "",
                          locationLevel3Code: "",
                        }))
                    }}
                  >
                    {locationSuggest.countries?.map((item: any) => (
                      <Select.Option key={item?.id} value={item?.code}>
                        {item?.name}
                      </Select.Option>
                    ))}
                  </SelectAddress>
                </Form.Item>
              </FloatLabel>
            )}
          </Form.Item>
        </Col>
      )}

      <Col span={24}>
        <Form.Item noStyle shouldUpdate={onShouldUpdate ? onShouldUpdate : (pre: any, next: any) => pre.country !== next.country}>
          {() => (
            <FloatLabel label={"Tỉnh/Thành phố"} value={formRef.getFieldValue("province")} className={"!mb-4"}>
              <Form.Item
                name="province"
                rules={
                  requireLocation?.province
                    ? [
                        {
                          required: true,
                          message: "Tỉnh/Thành phố không được để trống",
                        },
                      ]
                    : []
                }
              >
                <SelectAddress
                  showSearch
                  allowClear
                  loading={loadingLocation.provinces}
                  disabled={!formRef.getFieldValue("country")}
                  getPopupContainer={(trigger) => trigger.parentNode}
                  optionFilterProp="children"
                  notFoundContent={<Empty />}
                  filterOption={(input: any, option: any) => filterOption(input, option)}
                  filterSort={(optionA: any, optionB: any) => filterSort(optionA, optionB)}
                  onChange={(e) => {
                    formRef.setFieldsValue({
                      province: e ?? "",
                      locationLevel1: "",
                      locationLevel2: "",
                      locationLevel3: "",
                    })

                    if (e)
                      setLocationParams((prevState: any) => ({
                        ...prevState,
                        provinceCode: e.toString(),
                        locationLevel1Code: "",
                        locationLevel2Code: "",
                        locationLevel3Code: "",
                      }))
                  }}
                >
                  {locationSuggest.provinces?.map((item: any) => (
                    <Select.Option key={item?.id} value={item?.code}>
                      {item?.name}
                    </Select.Option>
                  ))}
                </SelectAddress>
              </Form.Item>
            </FloatLabel>
          )}
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item noStyle shouldUpdate={(pre, next) => pre.province !== next.province || pre.country !== next.country}>
          {() => (
            <FloatLabel
              label={`${location?.country === "CN" || formRef.getFieldValue("country") === "CN" ? "Địa khu" : "Quận/Huyện"}`}
              value={formRef.getFieldValue("locationLevel1")}
              className={"!mb-4"}
            >
              <Form.Item
                name="locationLevel1"
                rules={
                  requireLocation?.locationLevel1 || !isEmpty(locationSuggest.locationLevel1)
                    ? [
                        {
                          required: true,
                          message: "Không được để trống trường này.",
                        },
                      ]
                    : []
                }
              >
                <SelectAddress
                  showSearch
                  allowClear
                  loading={loadingLocation.locationLevel1}
                  getPopupContainer={(trigger) => trigger.parentNode}
                  notFoundContent={<Empty />}
                  disabled={!formRef.getFieldValue("country") || !formRef.getFieldValue("province")}
                  optionFilterProp="children"
                  filterOption={(input: any, option: any) => filterOption(input, option)}
                  filterSort={(optionA: any, optionB: any) => filterSort(optionA, optionB)}
                  onChange={(e) => {
                    formRef.setFieldsValue({
                      locationLevel1: e ?? "",
                      locationLevel2: "",
                      locationLevel3: "",
                    })
                    if (e)
                      setLocationParams((prevState: any) => ({
                        ...prevState,
                        locationLevel1Code: e.toString(),
                        locationLevel2Code: "",
                        locationLevel3Code: "",
                      }))
                  }}
                >
                  {locationSuggest.locationLevel1?.map((item: any) => (
                    <Select.Option key={item?.id} value={item?.code}>
                      {item?.name}
                    </Select.Option>
                  ))}
                </SelectAddress>
              </Form.Item>
            </FloatLabel>
          )}
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item noStyle shouldUpdate={(pre, next) => pre.province !== next.province || pre.country !== next.country || pre.locationLevel1 !== next.locationLevel1}>
          {() => (
            <FloatLabel
              label={`${location?.country === "CN" || formRef.getFieldValue("country") === "CN" ? "Quận/Huyện" : "Phường/Xã"}`}
              value={formRef.getFieldValue("locationLevel2")}
              className={"!mb-4"}
            >
              <Form.Item
                name="locationLevel2"
                rules={
                  requireLocation?.locationLevel2 || !isEmpty(locationSuggest.locationLevel2)
                    ? [
                        {
                          required: true,
                          message: "Không được để trống trường này.",
                        },
                      ]
                    : []
                }
              >
                <SelectAddress
                  showSearch
                  allowClear
                  loading={loadingLocation.locationLevel2}
                  getPopupContainer={(trigger) => trigger.parentNode}
                  notFoundContent={<Empty />}
                  disabled={!formRef.getFieldValue("country") || !formRef.getFieldValue("province") || !formRef.getFieldValue("locationLevel1")}
                  optionFilterProp="children"
                  filterOption={(input: any, option: any) => filterOption(input, option)}
                  filterSort={(optionA: any, optionB: any) => filterSort(optionA, optionB)}
                  onChange={(e) => {
                    formRef.setFieldsValue({
                      locationLevel2: e ?? "",
                      locationLevel3: "",
                    })
                    if (e)
                      setLocationParams((prevState: any) => ({
                        ...prevState,
                        locationLevel2Code: e.toString(),
                        locationLevel3Code: "",
                      }))
                  }}
                >
                  {locationSuggest.locationLevel2?.map((item: any) => (
                    <Select.Option key={item?.id} value={item?.code}>
                      {item?.name}
                    </Select.Option>
                  ))}
                </SelectAddress>
              </Form.Item>
            </FloatLabel>
          )}
        </Form.Item>
      </Col>

      {!isEmpty(locationSuggest.locationLevel3) && (formRef?.getFieldValue("country") === "CN" || location.country === "CN") && (
        <Col span={24} id={"locationLevel3"}>
          <Form.Item
            noStyle
            shouldUpdate={(pre, next) =>
              pre.country !== next.country ||
              pre.province !== next.province ||
              pre.locationLevel1 !== next.locationLevel1 ||
              pre.locationLevel2 !== next.locationLevel2 ||
              pre.locationLevel3 !== next.locationLevel3
            }
          >
            {() => (
              <FloatLabel label={"Hương/Xã"} value={formRef.getFieldValue("locationLevel3")} className={"!mb-4"}>
                <Form.Item
                  name="locationLevel3"
                  rules={
                    requireLocation?.locationLevel3 || !isEmpty(locationSuggest.locationLevel3)
                      ? [
                          {
                            required: true,
                            message: "Hương/Xã không được bỏ trống",
                          },
                        ]
                      : []
                  }
                >
                  <SelectAddress
                    showSearch
                    allowClear
                    loading={loadingLocation.locationLevel3}
                    getPopupContainer={(trigger) => trigger.parentNode}
                    disabled={!formRef.getFieldValue("country") || !formRef.getFieldValue("province") || !formRef.getFieldValue("locationLevel1") || !formRef.getFieldValue("locationLevel2")}
                    optionFilterProp="children"
                    notFoundContent={<Empty />}
                    filterOption={(input: any, option: any) => filterOption(input, option)}
                    filterSort={(optionA: any, optionB: any) => filterSort(optionA, optionB)}
                    onChange={(e) => {
                      formRef.setFieldsValue({
                        locationLevel3: e ?? "",
                      })
                    }}
                  >
                    {locationSuggest.locationLevel3?.map((item: any) => (
                      <Select.Option key={item?.id} value={item?.code}>
                        {item?.name}
                      </Select.Option>
                    ))}
                  </SelectAddress>
                </Form.Item>
              </FloatLabel>
            )}
          </Form.Item>
        </Col>
      )}

      <Col span={24}>
        <Form.Item noStyle shouldUpdate={(pre, next) => pre.detail !== next.detail}>
          {() => {
            const warningDetail = () => {
              const detailAdd = formRef.getFieldValue("detail")
              const regex = /^(?!\s+$).+/
              const regexCn = /[\u4E00-\u9FFF]/
              const courierCountry = location?.country || formRef.getFieldValue("country")

              if (detailAdd) {
                if ((courierCountry === "VN" && regex.test(detailAdd) && !regexCn.test(detailAdd)) || (courierCountry === "CN" && regex.test(detailAdd) && regexCn.test(detailAdd))) {
                  return undefined
                } else {
                  return `(Bạn đang nhập ${courierCountry === "VN" ? "tiếng Trung Quốc" : "tiếng Việt"}, vui lòng nhập địa chỉ chính xác nhất)`
                }
              }
              return undefined
            }

            return (
              <div className={"!mb-4"}>
                <FloatLabel label={"Địa chỉ cụ thể"} value={formRef.getFieldValue("detail")} className={" !mb-0"}>
                  <Form.Item
                    name="detail"
                    rules={
                      requireLocation?.detail
                        ? [
                            {
                              required: true,
                              message: "Không được để trống trường này.",
                            },
                          ]
                        : []
                    }
                  >
                    <InputTextAddress
                      value={formRef.getFieldValue("detail") || undefined}
                      disabled={!formRef.getFieldValue("country")}
                      onChange={(e) => {
                        formRef.setFieldValue("detail", e.target.value)
                      }}
                      className={"rounded-xl !h-[44px]"}
                    />
                  </Form.Item>
                </FloatLabel>
                <span className={"text-sm leading-[22px] text-[#f2ae1b]"}>{warningDetail()}</span>
              </div>
            )
          }}
        </Form.Item>
      </Col>
    </>
  )
}
