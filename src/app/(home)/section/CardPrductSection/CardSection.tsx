"use client";

import React, { FC, useEffect, useState } from "react"
import { useGetCategoriesPartner } from "@/hook/useCategories"
import { useQueryGetProductGsa } from "@/hook/useProduct"
import { get, isEmpty, map } from "lodash"
import { Autoplay } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/swiper-bundle.css"
import { css } from "@emotion/css"
import classNames from "classnames"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { ProductListSkeleton } from "../ProductListSkeleton"
import { faCircleQuestion, faClose, faChevronLeft, faChevronRight } from "@fortawesome/pro-regular-svg-icons"
import { ItemProductGsa } from "@/component/ItemProduct/ItemProductGsa"
import { Drawer } from "antd"
import { useAppStore } from "@/stores/appStore";

type Props = {
  cardName: any,
  isSelected?: boolean
}

const CardSection : FC<Props> = ({ cardName, isSelected }) => {
  const [isShowTooltip, setIsShowTooltip] = useState(false)
  const { data: dataCategory, isLoading: isLoadingCategory } = useGetCategoriesPartner({marketPlace: "1688"})

  const { data: dataProduct, isLoading: isLoadingProduct, refetch} = useQueryGetProductGsa(
    {
      categoryId: get(dataCategory, "0.categoryId"),
      rankType: cardName?.key,
      limit: 20,
      isSelected
    },
    !isEmpty(dataCategory)
  )
  const  interestedStore = useAppStore(state => state.interested)

  useEffect(() => {
    if (interestedStore) {
      refetch()
    }
    // eslint-disable-next-line
  }, [interestedStore])

  const hideTooltip = () => {
    setIsShowTooltip(false)
  }

  const mediaTitle = css(`
    @media (max-width: 376px) {
      max-width: 200px;
    }
  `)

  const [active, setActive] = useState(0)
  const [swiperRef, setSwiperRef] = useState(null as any)
  const [productLength, setProductLength] = useState<number>(dataProduct?.length || 0)
  const [numberPerView, setPumberPerView] = useState<number>(dataProduct?.length || 0)

  useEffect(() => {
    setProductLength(dataProduct?.length || 0)
    setPumberPerView(4)
  },[dataProduct])
  const prevHandler = () => {
    swiperRef.slidePrev()
  }
  const nextHandler = () => {
    swiperRef.slideNext()
  }
  
  const handleMouseEnter = () => {
    swiperRef?.autoplay?.stop()
  }
  const handleMouseLeave = () => {
    swiperRef?.autoplay?.start()
  }

  return (
    <>
      <div className={classNames("flex flex-col gap-2 mt-2 md:mt-4")}>
        <div className="rounded-xl bg-no-repeat bg-center overflow-hidden bg-cover">
          <div className="mx-2 bg-white p-2 rounded-xl gap-2 flex flex-col min-h-28 sm:p-4 group">
            <div className="flex justify-between items-center">
              <div className="flex flex-row items-center flex-wrap">
                <h3 className={classNames("my-0 font-bold text-sm uppercase text-gray_900 ", mediaTitle)}>
                  {cardName?.label}
                  <FontAwesomeIcon icon={faCircleQuestion} className="text-[#B1B1B1] text-sm h-[14px] w-[14px] ml-1" onClick={() => {setIsShowTooltip(true)}} />
                </h3>
              </div>
              <a href={`/products/gsa?rankType=${cardName?.key}&categoryId1=${get(dataCategory, "0.categoryId")}&categoryDefault=${get(dataCategory, "0.categoryId")}`} className="no-underline">
                <span className="flex justify-center items-center">
                  <span className="m-0 mr-1 text-[12px] text-[#037574] leading-[16px] no-underline">Xem thêm</span>
                </span>
              </a>
            </div>
              {isLoadingProduct || isLoadingCategory ? (
                <ProductListSkeleton columns={1} colSpans={[]} />
              ) : (
                <div className={classNames('relative w-full ')} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  <button
                    onClick={prevHandler}
                    className={classNames(
                      active > 0 ? 'block' : 'hidden',
                      'bg-transparent text-primary cursor-pointer w-0 h-0 z-50 duration-300 group-hover:-left-10 group-hover:rounded-[32px] flex items-center justify-center group-hover:bg-white group-hover:shadow-lg  group-hover:h-8  group-hover:w-8 absolute text-center top-0 bottom-0 -left-2 my-auto'
                    )}
                  >
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </button>
                  <button
                    onClick={nextHandler}
                    className={classNames(
                      active >= productLength - numberPerView ? 'hidden' : 'block',
                      'bg-transparent text-primary cursor-pointer w-0 h-0 z-50 duration-300 group-hover:-right-10 group-hover:rounded-[32px] flex items-center justify-center group-hover:bg-white group-hover:shadow-lg  group-hover:h-8  group-hover:w-8 absolute text-center top-0 bottom-0 -right-4 my-auto'
                    )}
                  >
                    <FontAwesomeIcon icon={faChevronRight} />
                  </button>
                  <Swiper
                    autoplay={{
                      delay: 6000,
                      disableOnInteraction: false,
                    }}
                    className="w-full"
                    spaceBetween={8}
                    slidesPerView={2}
                    modules={[Autoplay]}
                    loop={false}
                    onSwiper={(swiper:any) => setSwiperRef(swiper)}
                    onSlideChange={(swiper:any) => {
                      setActive(swiper.activeIndex)
                      const width = Number(swiper?.currentBreakpoint)
                      if (width === 640) setPumberPerView(3)
                      else if (width === 768) setPumberPerView(4)
                      else if (width === 1024) setPumberPerView(6)
                      else if (width === 1440) setPumberPerView(8)
                    }}
                    breakpoints={{
                      640: {
                        spaceBetween: 15,
                        slidesPerView: 3,
                      },
                      768: {
                        spaceBetween: 20,
                        slidesPerView: 4,
                      },
                      1024: {
                        spaceBetween: 30,
                        slidesPerView: 6,
                      },
                      1440: {
                        spaceBetween: 30,
                        slidesPerView: 8,
                      },
                    }}
                  >
                    {map(dataProduct, (item, index) => {
                      return (
                        <SwiperSlide key={item.itemId}>
                          <ItemProductGsa data={item} index={index} target="_blank"/>
                        </SwiperSlide>
                      )
                      })}
                  </Swiper>
                </div>
              )}

              {!isLoadingProduct && !isLoadingCategory && isEmpty(dataProduct) && (
                <div className="w-full flex flex-col justify-center items-center py-4">
                  <img className="w-[232px] object-contain" src={"/img/home/empty.svg"} alt="empty" />
                  <span className="text-gray_600 -mt-10 text-[12px]">Không có sản phẩm nào!!!</span>
                </div>
              )}
            </div>
          </div>
      </div>
      {isShowTooltip && (
        <Drawer title={null} closeIcon={null} open={true} placement={"bottom"} onClose={hideTooltip} height={"auto"} className="[&_.ant-drawer-body]:p-4 rounded-tl-xl rounded-tr-xl">
          <div>
            <div className={"text-center relative"}>
              <div className={"text-base font-medium"}>{cardName?.label}</div>
              <FontAwesomeIcon onClick={hideTooltip} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
            </div>
            <div className={"my-4 text-sm"}>{cardName?.tooltip}</div>
            <div onClick={hideTooltip} className={"w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"}>
              Đóng
            </div>
          </div>
        </Drawer>
      )}
    </>
  )
}

export default CardSection
