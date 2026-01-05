import SupplierSection from "./container"
import { StrapiApi } from "@/api/Server/StrapiApi"
import { isLogged } from "@/middleware/checkLogin"

export default async function IndexScreenSupplier() {
  const { logged } = await isLogged()
  const { data } = await StrapiApi.fetchStrapi({
    "filters[code]": "sabodeal",
    "populate[blocks][populate][products][populate]": "*",
    "populate[blocks][populate][image][populate]": "url",
    "populate[blocks][populate][shops][populate][image]": "*",
    "populate[blocks][populate][banners][populate][image_mobile][populate]": "*",
  })
  return <SupplierSection supplierData={data} logged={logged} />
}
