import { apiClient } from "@util/Api/Server"
import { ICampaign } from "@/type/Campaign"

const getCampaigns = () => apiClient.get<ICampaign[]>("/campaigns", undefined, { next: { revalidate: 1 } })

export const CampaignApi = {
  getCampaigns,
}
