"use client"

import { Image, Skeleton } from "antd"
import { first, isEmpty } from "lodash"
import React, { useEffect } from "react"
import "swiper/css"
import "swiper/css/thumbs"
import { Thumbs } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { faChevronRight } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type Props = {
  imageProducts: any
  mainMedia: { url?: string; type?: string }
  setOpenDrawer: (value: boolean) => void
  setMainMedia: (data: { url?: string; type?: string }) => void
}

export const MediaProduct: React.FC<Props> = ({ imageProducts, mainMedia, setMainMedia, setOpenDrawer }) => {
  useEffect(() => {
    if (!isEmpty(imageProducts)) {
      setMainMedia(first(imageProducts) || {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageProducts])

  return (
    <div className="sticky">
      <div className="w-full overflow-hidden relative aspect-square">
        {!isEmpty(mainMedia) ? (
          <>
            {mainMedia?.type === "image" && <Image height="100%" width="100%" className="object-contain" preview={true} src={mainMedia?.url} />}
            {mainMedia?.type === "video" && (
              <video id="video-preview" controls className="w-full h-auto aspect-square" autoPlay={false} loop muted>
                <source src={mainMedia?.url} type="video/mp4" />
              </video>
            )}
          </>
        ) : (
          <Skeleton.Avatar active={true} shape="square" className="w-full h-auto aspect-square" style={{ width: "100%", height: "auto", aspectRatio: "1 / 1" }} />
        )}
      </div>

      <div className="flex justify-between items-center p-2">
        {imageProducts.length > 0 && !isEmpty(mainMedia) && (
          <>
            <Swiper className="flex-1" spaceBetween={8} slidesPerView={7} modules={[Thumbs]}>
              {imageProducts?.map((item: { url: string; type: string }, index: number) => {
                return (
                  <SwiperSlide
                    key={index}
                    className={`h-13 aspect-square border border-solid  active:border-rose-600 hover:border-rose-600 focus:border-rose-600 overflow-hidden cursor-pointer rounded-lg ${
                      mainMedia?.url === item?.url ? "border-rose-600" : "border-transparent"
                    }`}
                    onMouseOver={() => setMainMedia(item)}
                    onClick={() => setMainMedia(item)}
                  >
                    {item?.type === "image" && <Image className="object-contain" preview={false} src={item?.url} />}
                    {item?.type === "video" && (
                      <>
                        {/* <div className="w-full h-full bg-gray-600 flex justify-center items-center">
                          <FontAwesomeIcon icon={faPlay} style={{ color: "#ffffff" }} />
                        </div> */}
                        <video id="video-preview" controls className="w-full h-auto aspect-square" autoPlay={false} muted>
                          <source src={mainMedia?.url + "#t=0.1"} type="video/mp4" />
                        </video>
                      </>
                    )}
                  </SwiperSlide>
                )
              })}
            </Swiper>
            <div className="p-2 h-full top-0 bg-white text-gray_900 right-0 cursor-pointer" onClick={() => setOpenDrawer(true)}>
              <FontAwesomeIcon icon={faChevronRight} style={{ color: "#b1b1b1" }} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
