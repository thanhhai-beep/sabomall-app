"use client"

import CategoryDrawer from "./CategoryDrawer"
import { Drawer } from "antd"
import classNames from "classnames"
import { get, isEmpty, last, map } from "lodash"
import { FC, useState } from "react"
import { Autoplay } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/swiper-bundle.css"
import { css } from "@emotion/css"
import { faAngleRight, faCircleQuestion, faClose } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Select } from "@/component/DesignSystem/Basic/Select"
import { ItemProductGsa } from "@/component/ItemProduct/ItemProductGsa"
import { useGetCategoriesPartner } from "@/hook/useCategories"
import { useQueryGetProductGsa } from "@/hook/useProduct"
import { TCategoryPartner } from "@/type/EIInformation"
import { TProductGsaRankType } from "@/type/Home"
import { ProductListSkeleton } from "../ProductListSkeleton"

type TBoxGsa = {
  title: string
  type: TProductGsaRankType
  tooltip: string
}

const BoxGsa: FC<TBoxGsa> = ({ title, type, tooltip }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isShowTooltip, setIsShowTooltip] = useState(false)
  const [categorySelected, setCategorySelected] = useState<TCategoryPartner[]>([])
  const { data: dataCategory, isLoading: isLoadingCategory } = useGetCategoriesPartner({
    marketPlace: "1688",
  })

  const { data: dataProduct, isLoading: isLoadingProduct } = useQueryGetProductGsa(
    {
      categoryId: last(categorySelected)?.categoryId || get(dataCategory, "0.categoryId"),
      rankType: type,
      limit: 20,
    },
    !isEmpty(dataCategory)
  )

  const onOpenDrawer = () => {
    setIsOpen(true)
  }

  const onCloseDrawer = (value?: TCategoryPartner[]) => {
    setCategorySelected(value || [])
    setIsOpen(false)
  }

  const openTooltip = () => {
    setIsShowTooltip(true)
  }

  const hideTooltip = () => {
    setIsShowTooltip(false)
  }

  const mediaTitle = css(`
    @media (max-width: 376px) {
      max-width: 200px;
    }
  `)

  return (
    <>
      <div className="flex flex-col gap-2 mt-2 md:mt-4">
        <div className="mx-2 rounded-xl bg-no-repeat bg-center overflow-hidden bg-cover bg-white">
          <div className="bg-white p-2 rounded-xl gap-2 flex flex-col min-h-28 md:p-4">
            <div className="flex justify-between items-center">
              <div className="flex flex-row items-center flex-wrap">
                <h3 className={classNames("my-0 font-bold text-sm uppercase text-gray_900 ", mediaTitle)}>
                  {title}
                  <FontAwesomeIcon icon={faCircleQuestion} className="text-[#B1B1B1] text-sm h-[14px] w-[14px] ml-1" onClick={openTooltip} />
                </h3>
              </div>

              <a href={`/products/gsa?rankType=${type}&categoryId1=${get(dataCategory, "0.categoryId")}&categoryDefault=${get(dataCategory, "0.categoryId")}`} className="no-underline">
                <span className="flex justify-center items-center">
                  <span className="m-0 text-[12px] text-[#B1B1B1] leading-[16px] no-underline">Khám phá</span>
                  <FontAwesomeIcon icon={faAngleRight} className="text-[#B1B1B1] text-[14px] h-[14px] w-[14px]" />
                </span>
              </a>
            </div>
            <Select open={false} className="w-full" value={last(categorySelected)?.name || get(dataCategory, "0.name", "")} onClick={onOpenDrawer} />

            {isLoadingProduct || isLoadingCategory ? (
              <ProductListSkeleton columns={1} colSpans={[]} />
            ) : (
              <Swiper
                autoplay={{
                  delay: 6000,
                  disableOnInteraction: false,
                }}
                className="w-full"
                spaceBetween={8}
                slidesPerView={2.5}
                modules={[Autoplay]}
                loop
                breakpoints={{
                  640: {
                    spaceBetween: 15,
                    slidesPerView: 3.5
                  },
                  768: {
                    spaceBetween: 20,
                    slidesPerView: 4.5
                  },
                  1024: {
                    spaceBetween: 30,
                    slidesPerView: 6.5
                  },
                  1440: {
                    spaceBetween: 30,
                    slidesPerView: 7.5
                  }
                }}
              >
                {map(dataProduct, (item) => {
                  return (
                    <SwiperSlide key={item.itemId} className="w-fit relative">
                      <ItemProductGsa data={item} />
                    </SwiperSlide>
                  )
                })}
              </Swiper>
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
      {isOpen && <CategoryDrawer onCloseDrawer={onCloseDrawer} categorySelected={categorySelected} />}
      {isShowTooltip && (
        <Drawer title={null} closeIcon={null} open={true} placement={"bottom"} onClose={hideTooltip} height={"auto"} className="[&_.ant-drawer-body]:p-4 rounded-tl-xl rounded-tr-xl">
          <div>
            <div className={"text-center relative"}>
              <div className={"text-base font-medium"}>{title}</div>
              <FontAwesomeIcon onClick={hideTooltip} className={"absolute top-[5px] right-[10px] text-gray_300"} icon={faClose} />
            </div>
            <div className={"my-4 text-sm"}>{tooltip}</div>
            <div onClick={hideTooltip} className={"w-full bg-primary text-[16px] text-white text-center h-[40px] leading-[40px] rounded-[8px]"}>
              Đóng
            </div>
          </div>
        </Drawer>
      )}
    </>
  )
}

export default BoxGsa
