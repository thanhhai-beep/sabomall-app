import SupplierSection from "./container"
import { StrapiApi } from "@/api/Server/StrapiApi"
import { isLogged } from "@/middleware/checkLogin"

type Props = {
  params: {
    slug: string
  }
}

export default async function IndexScreenSupplier({ params }: Props) {
  const { logged } = await isLogged()
  const { data } = await StrapiApi.fetchStrapi({
    "filters[code]": `campaign-${params?.slug}`,
    "populate[blocks][populate][products][populate]": "*",
    "populate[blocks][populate][image][populate]": "url",
    "populate[blocks][populate][shops][populate][image]": "*",
    "populate[blocks][populate][banners][populate][image_mobile][populate]": "*",
  })
  return <SupplierSection supplierData={data} logged={logged} />
}
