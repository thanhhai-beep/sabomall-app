"use client";

import React, { FC, useEffect, useRef, useState } from "react"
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
import { faChevronLeft, faChevronRight } from "@fortawesome/pro-regular-svg-icons"
import { ItemProductGsa } from "@/component/ItemProduct/ItemProductGsa"
import { Tabs } from "antd"
import { TProductGsaRankType } from "@/type/Home"
import CardSection from "./CardSection";
import { useAppStore } from "@/stores/appStore";
// import SelectCategory from "@/component/SelectCategories";

type Props = {
  title: string
  listTab: any
  srcImg?: string
}

const CardProduct: FC<Props> = ({ title, listTab, srcImg }) => {
  const { data: dataCategory, isLoading: isLoadingCategory } = useGetCategoriesPartner({ marketPlace: "1688" }, true)
  const [catId, setCatId] = useState<string | number | undefined>(0)
  const [tab, setTab] = useState<TProductGsaRankType>(listTab?.[0].key)
  const [isSelected, setIsSelected] = useState<boolean>(false)
  const [isMobile, setIsMobile] = useState(false)
  const [tabHistory, setTabHistory] = useState<any>([])

  // const { data: dataCategoryStore } = useGetCategoriesStore()
  // useEffect(() => {
  //   if (dataCategoryStore) {
  //     setCatId(dataCategoryStore?.categoryIds?.[0])
  //   }
  // }, [dataCategoryStore])

  useEffect(() => {
    if (dataCategory) {
      setCatId(get(dataCategory, "0.categoryId"))
      setIsSelected(false)
    }
  }, [dataCategory])

  const { data: dataProduct, isLoading: isLoadingProduct , refetch} = useQueryGetProductGsa(
    {
      categoryId: catId,
      rankType: tab,
      limit: 20,
      isSelected
    },
    catId !== 0 && !isMobile
  )
  const  interestedStore = useAppStore(state => state.interested)

  useEffect(() => {
    if (interestedStore) {
      refetch()
    }
    // eslint-disable-next-line
  }, [interestedStore])


  const mediaTitle = css(`
    @media (max-width: 376px) {
      max-width: 200px;
    }
  `)

  const headerCard = css(`
    .ant-tabs-nav{
      margin-bottom: 0px;
    }
    .ant-tabs-nav::before{
      content: none;
    }
  `)

  const [proActive, setProActive] = useState(0)
  const [swiperRef, setSwiperRef] = useState(null as any)
  const [productLength, setProductLength] = useState<number>(dataProduct?.length || 0)
  const [numberPerView, setPumberPerView] = useState<number>(dataProduct?.length || 0)
  const elementRef = useRef<any>(null);

  useEffect(() => {
    setProductLength(dataProduct?.length || 0)
    setPumberPerView(8)
  }, [dataProduct])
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

  useEffect(() => {
    const updateWidth = () => {
      if (elementRef.current) {
        const width = elementRef.current?.offsetWidth
        if (width >= 640 && width < 768) {
          setPumberPerView(3)
          setIsMobile(true)
        } else if (width >= 768 && width < 1024) {
          setPumberPerView(4)
          setIsMobile(true)
        } else if (width >= 1024 && width < 1440) {
          setPumberPerView(6)
          setIsMobile(false)
        } else if (width >= 1440) {
          setPumberPerView(8)
          setIsMobile(false)
        }
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => {
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const handleChangTab = (key: string) => {
    const existingTab = tabHistory.find((tab:any) => tab.key === key);
    swiperRef.slideTo(existingTab?.proActive || 0);

    const filteredHistory = tabHistory.filter((tab: any) => tab.key !== key);
    const active = { key: tab, proActive: proActive };
    setTabHistory([active, ...filteredHistory]);
    setProActive(existingTab?.proActive || 0)
    
    setTab(key as TProductGsaRankType)
  }

  return (
    <>
      <div ref={elementRef}>
        <div className={classNames("md:flex flex-col gap-2 mt-2 md:mt-4 hidden ", headerCard)}>
          <div className="rounded-xl bg-no-repeat bg-center overflow-hidden bg-cover">
            <div className="mx-2 bg-white p-4 rounded-xl gap-2 flex flex-col min-h-28 sm:px-8 sm:py-4">
              <div className="flex justify-between items-center border border-b-[#f0f0f0] border-t-white  border-l-white border-r-white">
                <div className="flex flex-row items-center mr-3">
                  <h3 className={classNames("my-0 font-bold lg:text-sm md:text-[13px] uppercase text-gray_900 ", mediaTitle)}>
                    {title}
                  </h3>
                  {srcImg && <img src={srcImg} alt="" className="ml-2" />}
                </div>
                <div className="bg-white">
                  <Tabs className="text-[12px]" defaultActiveKey={tab} items={listTab} onChange={(key: string) => { handleChangTab(key) }} />
                </div>

                <a href={`/products/gsa?rankType=${tab}&categoryId1=${get(dataCategory, "0.categoryId")}&categoryDefault=${get(dataCategory, "0.categoryId")}`} className="no-underline">
                  <span className="flex justify-center items-center">
                    <span className="m-0 text-[12px] text-[#037574] leading-[16px] no-underline">Xem thêm</span>
                  </span>
                </a>
              </div>
              <div className="pt-4 pb-2">
                {/* <div className="flex justify-between">
                  <SelectCategory setCatId={setCatId} setIsSelected={setIsSelected}/>
                  <div className="text-sm inline-flex items-center gap-1 text-gray_600 pb-5">
                    <span className="mt-[2px]"> Cung cấp độc quyền bởi <span className="text-[#ff4000]">1688</span></span>
                    <img src="/logo-gobiz-short.png" alt="" />
                  </div>
                </div> */}

                {isLoadingProduct || isLoadingCategory ? (
                  <ProductListSkeleton columns={1} colSpans={[]} />
                ) : (
                  <div className="group px-4 sm:px-8 -mx-4 sm:-mx-8">
                    <div className={classNames('relative w-full ')} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                      <button
                        onClick={prevHandler}
                        className={classNames(
                          proActive > 0 ? 'block' : 'hidden',
                          'bg-transparent text-primary cursor-pointer w-0 h-0 z-50 duration-300 group-hover:-left-10 group-hover:rounded-[32px] flex items-center justify-center group-hover:bg-white group-hover:shadow-lg  group-hover:h-8  group-hover:w-8 absolute text-center top-0 bottom-0 -left-5 my-auto'
                        )}
                      >
                        <FontAwesomeIcon icon={faChevronLeft} />
                      </button>
                      <button
                        onClick={nextHandler}
                        className={classNames(
                          proActive >= productLength - numberPerView ? 'hidden' : 'block',
                          'bg-transparent text-primary cursor-pointer w-0 h-0 z-50 duration-300 group-hover:-right-10 group-hover:rounded-[32px] flex items-center justify-center group-hover:bg-white group-hover:shadow-lg  group-hover:h-8  group-hover:w-8 absolute text-center top-0 bottom-0 -right-5 my-auto'
                        )}
                      >
                        <FontAwesomeIcon icon={faChevronRight} />
                      </button>
                      <Swiper
                        autoplay={{
                          delay: 9000,
                          disableOnInteraction: false,
                        }}
                        className="w-full"
                        spaceBetween={8}
                        slidesPerView={2}
                        modules={[Autoplay]}
                        loop={false}
                        onSwiper={(swiper: any) => setSwiperRef(swiper)}
                        onSlideChange={(swiper: any) => {
                          setProActive(swiper.activeIndex)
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
                            spaceBetween: 20,
                            slidesPerView: 6,
                          },
                          1440: {
                            spaceBetween: 20,
                            slidesPerView: 8,
                          },
                        }}
                      >
                        {map(dataProduct, (item, index) => {
                          return (
                            <SwiperSlide key={item.itemId}>
                              <ItemProductGsa data={item} index={index} target="_blank" />
                            </SwiperSlide>
                          )
                        })}
                      </Swiper>
                    </div>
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
        </div>
        <div className="block md:hidden">
          {listTab && isMobile && listTab?.map((item: any, index: number) =>
            <div key={index}><CardSection cardName={item} isSelected={isSelected}/></div>
          )}
        </div>
      </div>
    </>
  )
}

export default CardProduct