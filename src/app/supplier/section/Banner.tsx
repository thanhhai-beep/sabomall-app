import { get } from "lodash"
import Image from "next/image"
import React, { FC } from "react"
import { IBlocks } from "@/type/strapi"

interface IBannerProps {
  banners: IBlocks
}

const Banner: FC<IBannerProps> = ({ banners }) => {
  const url = get(banners, "banners.data.0.attributes.image_mobile.data.attributes.url", "")
  const imageAlt = get(banners, "banners.data.0.attributes.image_mobile.data.attributes.alternativeText", "")
  return <Image src={url} alt={imageAlt} className="w-full object-cover h-[140px] rounded-xl" width={100} height={100} />
}

export default Banner
