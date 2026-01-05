import { ProductDetailSection } from "./section/ProductDetailSection"
import type { Metadata } from "next"
import { appConfig } from "@config/app"
import { ProductApi } from "@/api/Server/ProductApi"
import { isLogged } from "@/middleware/checkLogin"
import { IProductDetail } from "@/type/ProductDetail"

type Props = {
  params: object | any
}

const getProductDetail = async (slug: any) => {
  if (slug) {
    const id = typeof slug === "string" ? slug.split("-u.")[1] : slug[0]?.split("-u.")[1]

    return ProductApi.getProductDetail(id)
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const response = await getProductDetail(params.slug)
  const product = response?.data || ({} as IProductDetail)
  const title = `${product?.name} | Sabomall`
  return {
    title,
    description: title,
    metadataBase: new URL(appConfig.appUrl),
    openGraph: {
      title,
      description: title,
      images: {
        url: product.featuredImage,
        width: "100%",
        height: "100%",
      },
    },
    twitter: {
      title,
      description: title,
      images: {
        url: product.featuredImage,
        width: "100%",
        height: "100%",
      },
    },
    alternates: {
      canonical: "https://m.sabomall.com/products/" + params.slug,
    },
  }
}

export default async function IndexScreenProductsDetail({ params }: Props) {
  const response = await getProductDetail(params.slug)
  const product = response?.data || ({} as IProductDetail)
  const userLogged = await isLogged()
  return <ProductDetailSection product={product || ({} as IProductDetail)} userLogged={userLogged?.profile} />
}
