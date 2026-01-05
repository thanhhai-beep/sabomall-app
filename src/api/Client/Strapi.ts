import { IParamStrapiDefault } from "@/type/Home"
import { ICategoryResponse, IPagesData, IShortcutResponse, StrapiResponse } from "@/types/strapi"
import { apiStrapi } from "@/util/Api/Server"

const getStrapiData = (params?: IParamStrapiDefault) => apiStrapi.get<StrapiResponse<IPagesData>>("/pages", params, { cache: "no-store" })
const getShortcut = (params?: IParamStrapiDefault) => apiStrapi.get<StrapiResponse<IShortcutResponse>>("/shortcuts", params, { cache: "no-store" })
const getCategoriesStrapi = (params?: IParamStrapiDefault) => apiStrapi.get<StrapiResponse<ICategoryResponse>>("/categories", params, { cache: "no-store" })

export const StrapiService = {
  getStrapiData,
  getShortcut,
  getCategoriesStrapi,
}
