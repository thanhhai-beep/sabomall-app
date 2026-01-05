import { apiStrapi } from "@util/Api/Server"
import { IPagesData, StrapiResponse } from "@/type/strapi"
import { IParamStrapiDefault } from "@/type/Suppier"

const fetchStrapi = (params?: IParamStrapiDefault) => apiStrapi.get<StrapiResponse<IPagesData>>("/pages", params, { cache: "no-store" })

export const StrapiApi = {
  fetchStrapi,
}
