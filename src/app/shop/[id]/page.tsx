import { ShopContainer } from "./views"
import axios from "axios"
import { Metadata } from "next"
import { appConfig } from "@/config/app"
import { TSupplier } from "@/type/Search"

type Props = {
  params: {
    id: string
  }
}

const getSupplier = async (id: string) => {
  const response = await axios.get<TSupplier>(`${appConfig.apiUrl}/supplier`, {
    headers: {
      "X-Tenant": appConfig.tenant || "m26",
    },
    params: {
      supplierId: id,
    },
  })
  return response.data
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supplier = await getSupplier(params.id)
  const title = `${supplier?.name}, Trang chủ Shop - Sabomall`
  return {
    title,
    description: title,
    metadataBase: new URL(appConfig.appUrl),
  }
}

export default async function IndexScreenShop({ params }: { params: { id: string } }) {
  const supplier = await getSupplier(params.id)
  return <ShopContainer supplier={supplier} />
}
