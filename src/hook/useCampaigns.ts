import { useQuery } from "@tanstack/react-query"
import { CampaignApi } from "@/api/Server/CampaignApi"

export const useCampaigns = () => {
  return useQuery({
    queryKey: ["campaigns-list"],
    queryFn: () => CampaignApi.getCampaigns(),
    refetchOnWindowFocus: false,
  })
}
