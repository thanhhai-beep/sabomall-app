"use client"

import { cardStyle, modalStyle } from "./style"
import { calculateFixedFee, calculateInternationalShippingFee, calculateSecureGoodsFee, findCategorySmbById } from "./util"
import { Button, Card, InputNumber, Modal, Spin, Tooltip } from "antd"
import { get, minBy } from "lodash"
import Link from "next/link"
import React, { useCallback, useEffect, useState } from "react"
import { faChartPie } from "@fortawesome/pro-thin-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useCurrency } from "@hook/currency"
import { useGetProductAnalytics } from "@hook/useProduct"
import { IProductDetail } from "@type/ProductDetail"
import { numberFormatter } from "@util/Common"
import { Currency } from "@/recoil"

interface Props {
  product: IProductDetail
}

interface IFormEstimateFee {
  quantity?: number | string
  weight?: number | string
  [key: string]: any
}

const dataAnalyticConfig = [
  {
    key: "vietnam",
    label: "Việt Nam",
  },
  {
    key: "china",
    label: "Trung Quốc",
  },
]

const summaryMap = [
  { key: "estimate_cost", title: "Chi phí nhập hàng" },
  { key: "estimate_revenue", title: "Doanh thu ước tính" },
  { key: "estimate_profit", title: "Lợi nhuận ước tính" },
  { key: "capital", title: "Tiền vốn hàng hóa" },
  { key: "estimate_fee", title: "Phí dịch vụ" },
  { key: "profit_and_lost", title: "Lãi lỗ ước tính" },
]

const defaultWeight = 0.5

const ecomercePlatformConfig = {
  shopee: {
    fee: 12 / 100,
    icon: "/img/product/shopee-1.svg",
  },
  tiktok: {
    fee: 9 / 100,
    icon: "/img/product/tiktok.svg",
  },
}

function getProductSalePrice(product: IProductDetail, exchangeRate?: number) {
  const min = minBy(product?.productSaleInfoView?.pricePolicyViews, (x: any) => x.salePrice)
  if (exchangeRate) {
    return (get(min, "salePrice") || 0) * exchangeRate
  }

  return get(min, "salePrice") || 0
}

export const ProductAnalytic = (props: Props) => {
  const { product } = props
  const [isShowModalAnalytic, setIsShowModalAnalytic] = useState(false)
  const [formEstimateCost, setFormEstimateCost] = useState<IFormEstimateFee>({})
  const [initialWeight, setInitialWeight] = useState(defaultWeight)
  const [estimateFee, setEstimateFee] = useState(0)
  const { rateTargetToMidCurrency, formatCurrency } = useCurrency()
  const exchangeRate = rateTargetToMidCurrency || 1
  const enableGetDataAnalytic = isShowModalAnalytic && !!product
  const { data: dataAnalyticsResponse, isLoading: isLoadingAnalytic } = useGetProductAnalytics(product, {
    enabled: enableGetDataAnalytic,
  })

  const fixedFee = calculateFixedFee({
    exchangeRate,
  })

  const secureGoodsFee = calculateSecureGoodsFee({
    price: getProductSalePrice(product),
    exchangeRate,
  })

  const dataAnalytics = dataAnalyticsResponse?.data

  // const dataAnalytics = sampleData
  // const isLoadingAnalytic = false
  const initialEstimateFee =
    calculateInternationalShippingFee({
      price: getProductSalePrice(product),
      weight: dataAnalytics?.weight || defaultWeight,
      categoryType: findCategorySmbById(dataAnalytics?.categoryId_cn || 0),
      exchangeRate: exchangeRate,
    }) +
    fixedFee +
    secureGoodsFee

  const totalSalePrice = getProductSalePrice(product, exchangeRate) * Number(formEstimateCost.quantity)
  const estimateCost = estimateFee + totalSalePrice

  useEffect(() => {
    setFormEstimateCost((state) => {
      state.weight = dataAnalytics?.weight || defaultWeight
      state.quantity = 1
      setInitialWeight(state.weight)
      return { ...state }
    })
  }, [dataAnalytics])

  useEffect(() => {
    setEstimateFee(initialEstimateFee)
  }, [initialEstimateFee])

  useEffect(() => {
    handleCalculateEstimateCost()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formEstimateCost])

  useEffect(() => {
    if (isShowModalAnalytic) {
      // @ts-ignore: Do not check this line
      if (typeof window["gtag"] === "function") {
        // @ts-ignore: Do not check this line
        window["gtag"]("event", "click_product_analytics", {
          platform: "mobile_web",
          app_name: "sabomall",
          screen_name: "ProductDetail",
          action: "onClick",
        })
      }
    }
  }, [isShowModalAnalytic])

  const getDataByCountry = useCallback(
    (country: string, field: string) => {
      return get(dataAnalytics, [country, "all", field]) || 0
    },
    [dataAnalytics]
  )

  const handleChangeFormEstimateCost = (key: string, value: any) => {
    setFormEstimateCost((state: any) => {
      if (key === "quantity" && value) {
        state.weight = Number((initialWeight * value).toFixed(2))
      }

      state[key] = value
      return { ...state }
    })
  }

  const handleCalculateEstimateCost = () => {
    const totalInternationalShippingFee = calculateInternationalShippingFee({
      price: getProductSalePrice(product) * Number(formEstimateCost.quantity),
      weight: Number(formEstimateCost.weight),
      categoryType: findCategorySmbById(dataAnalytics?.categoryId_cn || 0),
      exchangeRate: exchangeRate,
    })

    const totalSecureGoodsFee = calculateSecureGoodsFee({
      price: Number(formEstimateCost.quantity) * getProductSalePrice(product),
      exchangeRate: exchangeRate,
    })

    //const totalSalePrice = getProductSalePrice(product, exchangeRate) * Number(formEstimateCost.quantity)

    const _estimateFee = totalInternationalShippingFee + fixedFee + totalSecureGoodsFee

    //const totalEstimateFee = _estimateFee + totalSalePrice

    setEstimateFee(_estimateFee)
  }

  const getEstimateRevenue = () => {
    const price = getDataByCountry("vietnam", "price")
    return (price && Number(price) * Number(formEstimateCost.quantity)) || null
  }

  const getProfitFromEcomercePlatform = (platform: string) => {
    const fee = get(ecomercePlatformConfig, [platform, "fee"])
    if (!fee) return null
    if (!getEstimateRevenue()) return null
    return getEstimateRevenue() - getEstimateRevenue() * fee - estimateCost
  }

  const renderTooltipSummary = (key: string) => {
    const config = {
      estimate_cost: "Chi phí ước tính khi nhập sản phẩm về Hà Nội. Bạn có thể cập nhật số lượng sản phẩm, cân nặng để hệ thống ước tính chi phí",
      estimate_revenue: "Giá bán sản phẩm trung bình trên các sàn TMDT Việt Nam",
      estimate_profit: "Doanh thu ước tính - Chi phí nhập hàng",
      capital: "Hiện tại chỉ tính tiền hàng, phí Vận chuyển nội địa TQ sẽ cập nhật sau",
      estimate_fee: "Tổng phí dịch vụ ước tính chưa bao gồm phí giao hàng nội địa Việt Nam",
      profit_and_lost: `Doanh thu ước tính - chi phí nhập hàng - chi phí bán hàng cơ bản trên sàn. Shopee - ${ecomercePlatformConfig.shopee.fee * 100}%, Tiktokshop - ${
        ecomercePlatformConfig.tiktok.fee * 100
      }% (Phí sàn bắt buộc, thuế, gói freeship cơ bản)`,
    }

    return get(config, key)
  }

  const renderTooltipDetail = (country: string, key: string) => {
    const config = {
      china: {
        totalSold: "Tổng số sản phẩm đã bán trên 1688 trong 90 ngày gần đây",
        price: "Giá bán sản phẩm trên 1688",
        revenue: "Ước tính trên doanh số sản phẩm trong 90 ngày gần đây và giá bán trung bình",
      },
      vietnam: {
        totalSold: "Tổng số sản phẩm đã bán trên các sàn TMDT Việt Nam",
        price: "Giá bán sản phẩm trung bình trên các sàn TMDT Việt Nam",
        revenue: "Ước tính trên doanh số các sản phẩm và giá cả trung bình",
      },
    }

    return get(config, [country, key])
  }

  const renderCapital = () => {
    if (!formEstimateCost.quantity) return "Chưa có dữ liệu"
    return formatCurrency((formEstimateCost.quantity as number) * getProductSalePrice(product, exchangeRate), Currency.VND).formattedAmount
  }

  const renderProfitFromEcomercePlatform = () => {
    if (!getEstimateRevenue()) {
      return <div>Chưa có dữ liệu</div>
    }

    return (
      <>
        {["shopee", "tiktok"].map((x) => {
          const estimateProfit = getProfitFromEcomercePlatform(x)
          if (estimateProfit === null) return <></>
          return (
            <div key={x} className={"flex items-center justify-start gap-[8px] mb-[8px]"}>
              <img className={"h-[20px] w-[20px]"} src={get(ecomercePlatformConfig, [x, "icon"])} alt={x} />
              <span className={`${estimateProfit > 0 ? "text-green_900" : "text-primary"}`}>
                {estimateProfit > 0 && "+ "}
                {formatCurrency(estimateProfit, Currency.VND).formattedAmount}
              </span>
            </div>
          )
        })}
      </>
    )
  }

  return (
    <div id={"product-analytics-container"}>
      <div
        onClick={() => setIsShowModalAnalytic(true)}
        className={"font-bold border border-primary rounded-md text-center text-primary bg-white hover:bg-primary hover:text-white px-4 py-1 cursor-pointer"}
      >
        <FontAwesomeIcon icon={faChartPie} /> Phân tích cơ hội kinh doanh
      </div>
      <Modal
        rootClassName={modalStyle}
        width={800}
        title={
          <div className={"mb-[16px]"}>
            <div className={"flex gap-2 items-center"}>
              <img src={product?.featuredImage ?? product?.productImages[0]} alt={product?.name} className={"rounded-md w-[80px] h-[80px] bg-cover"} />
              <div>
                <h1 className={"mb-[13px] leading-[1.3rem] text-[16px] font-semibold"}>{product?.name}</h1>
              </div>
            </div>
            <div className={"flex items-center gap-1"}>
              <span className={"text-[14px] font-normal text-[#7D7E7E]"}>Giá bán:</span>
              <span className={"text-primary font-bold text-[20px]"}>{formatCurrency(getProductSalePrice(product as IProductDetail, exchangeRate), Currency.VND).formattedAmount}</span>
            </div>
          </div>
        }
        open={isShowModalAnalytic}
        destroyOnClose={true}
        footer={null}
        onCancel={() => setIsShowModalAnalytic(false)}
      >
        <Spin spinning={isLoadingAnalytic} className={"p-[20px]"}>
          <div className={"flex items-center gap-[8px] mb-[8px]"}>
            <div className={"w-1/2"}>
              <label htmlFor="" className={"mr-2 mb-[5px] font-bold block"}>
                Số lượng:
              </label>
              <InputNumber
                min={1}
                value={formEstimateCost.quantity}
                onChange={(value) => handleChangeFormEstimateCost("quantity", value)}
                placeholder={"Số lượng"}
                className={"w-full"}
                formatter={(value) => {
                  return `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
                }}
                parser={(value) => {
                  return value!.replace(/\$\s?|(,\.*)|\D/g, "")
                }}
              />
            </div>
            <div className={"w-1/2"}>
              <label htmlFor="" className={"mr-2 mb-[5px] font-bold block"}>
                Cân nặng dự kiến:
              </label>
              <div className={"border border-1 border-dashed rounded-md p-1"}>{numberFormatter(formEstimateCost.weight as string, ".")} (kg)</div>
              {/*<InputNumber*/}
              {/*  value={formEstimateFee.weight}*/}
              {/*  onChange={(value) => handleChangeFormEstimateCost('weight', value)}*/}
              {/*  placeholder={'Cân nặng (theo kg)'}*/}
              {/*  disabled={true}*/}
              {/*  className={'w-[160px]'}*/}
              {/*  formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}*/}
              {/*  parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}*/}
              {/*/>*/}
            </div>
          </div>
          <div className={"mb-2"}>
            <Button className={"w-full"} onClick={handleCalculateEstimateCost} type={"primary"}>
              Tính chi phí
            </Button>
          </div>

          <div className={"grid grid-cols-2 gap-[24px] mb-[24px]"}>
            {summaryMap.map((x) => (
              <div key={x.key} className={"flex-1 rounded-[12px] py-[14px] px-[20px] border-[#EBEBEB] border-solid border-[1px]"}>
                <div className={"text-[12px]"}>
                  {x.title}{" "}
                  <Tooltip placement="top" title={renderTooltipSummary(x.key)}>
                    <i className="fa-light fa-circle-info cursor-pointer text-gray_300"></i>
                  </Tooltip>
                </div>
                <div className={"text-[16px] text-primary font-bold"}>
                  {x.key === "estimate_cost" && formatCurrency(estimateCost, Currency.VND).formattedAmount}
                  {x.key === "estimate_revenue" && (
                    <>
                      {getDataByCountry("vietnam", "price") ? (
                        <>{formatCurrency(Number(getDataByCountry("vietnam", "price")) * Number(formEstimateCost.quantity), Currency.VND).formattedAmount}</>
                      ) : (
                        <>Chưa có dữ liệu</>
                      )}
                    </>
                  )}
                  {x.key === "estimate_profit" && (
                    <>
                      {getDataByCountry("vietnam", "price") ? (
                        <>
                          {formatCurrency(Number(getDataByCountry("vietnam", "price")) * Number(formEstimateCost.quantity) - estimateCost, Currency.VND).formattedAmount}
                          {formEstimateCost.quantity && Number(formEstimateCost.quantity) > 1 && (
                            <span className={"text-[12px] text-black_900"}>
                              {" "}
                              (
                              {
                                formatCurrency((Number(getDataByCountry("vietnam", "price")) * Number(formEstimateCost.quantity) - estimateCost) / Number(formEstimateCost.quantity), Currency.VND)
                                  .formattedAmount
                              }
                              /1SP)
                            </span>
                          )}
                        </>
                      ) : (
                        <>Chưa có dữ liệu</>
                      )}
                    </>
                  )}
                  {x.key === "capital" && renderCapital()}
                  {x.key === "estimate_fee" && formatCurrency(estimateFee, Currency.VND).formattedAmount}
                  {x.key === "profit_and_lost" && renderProfitFromEcomercePlatform()}
                </div>
              </div>
            ))}
          </div>

          <div className={"text-[20px] font-medium mb-[16px]"}>Dữ liệu thị trường sản phẩm</div>

          {dataAnalyticConfig.map((x, index) => (
            <React.Fragment key={index}>
              <Card title={`Nền tảng ${x.label}`} className={"mb-4 " + cardStyle}>
                <div className={"grid grid-cols-1 md:flex gap-[12px] md:gap-[24px] divide-y md:divide-x md:divide-y-0"}>
                  <div className={"flex-1 px-[16px] py-[16px] md:py-[24px]"}>
                    <div className={"text-[#7D7E7E] text-[14px]"}>
                      Đã bán {x.key === "china" && "(90 ngày)"}{" "}
                      <Tooltip placement="top" title={renderTooltipDetail(x.key, "totalSold")}>
                        <i className="fa-light fa-circle-info cursor-pointer text-gray_300"></i>
                      </Tooltip>
                    </div>
                    <div className={"font-medium text-[16px]"}>
                      {get(dataAnalytics, [x.key, "all", "totalSold"]) ? <>{numberFormatter(get(dataAnalytics, [x.key, "all", "totalSold"]), ".")} sản phẩm</> : <>Chưa có dữ liệu</>}
                    </div>
                  </div>
                  <div className={"flex-1 px-[16px] py-[24px]"}>
                    <div className={"text-[#7D7E7E] text-[14px]"}>
                      Giá bán trung bình{" "}
                      <Tooltip placement="top" title={renderTooltipDetail(x.key, "price")}>
                        <i className="fa-light fa-circle-info cursor-pointer text-gray_300"></i>
                      </Tooltip>
                    </div>
                    <div className={"font-medium text-[16px]"}>
                      {get(dataAnalytics, [x.key, "all", "price"]) ? (
                        <>{formatCurrency(get(dataAnalytics, [x.key, "all", "price"]) * (x.key === "china" ? exchangeRate : 1), Currency.VND).formattedAmount}</>
                      ) : (
                        <>Chưa có dữ liệu</>
                      )}
                    </div>
                  </div>
                  <div className={"flex-1 px-[16px] py-[24px]"}>
                    <div className={"text-[#7D7E7E] text-[14px]"}>
                      Doanh thu ước tính{" "}
                      <Tooltip placement="top" title={renderTooltipDetail(x.key, "revenue")}>
                        <i className="fa-light fa-circle-info cursor-pointer text-gray_300"></i>
                      </Tooltip>
                    </div>
                    <div className={"font-medium text-[16px]"}>
                      {get(dataAnalytics, [x.key, "all", "revenue"]) ? (
                        <>{formatCurrency(get(dataAnalytics, [x.key, "all", "revenue"]) * (x.key === "china" ? exchangeRate : 1), Currency.VND).formattedAmount}</>
                      ) : (
                        <>Chưa có dữ liệu</>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </React.Fragment>
          ))}
        </Spin>
        <div className="flex items-center justify-end mt-[24px]">
          <div className={"flex gap-[16px] items-center"}>
            <div className={"flex gap-[10px] items-center border-primary border-[1px] rounded-[4px] py-[9px] px-[24px] h-[44px] hidden"}>
              <img className={"w-[24px] h-[24px]"} src={"/product/shopee.svg"} alt="" />
              <Link href={`https://shopee.vn/search?keyword=${product.name}`} target={"_blank"} className={"text-primary font-bold"}>
                Sản phẩm tương tự trên shopee
              </Link>
            </div>
            <Button onClick={() => setIsShowModalAnalytic(false)} className={"bg-primary text-white font-bold h-[44px] leading-[38px] w-[98px] border-primary"}>
              Đóng
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
