import { SapoStoreApi } from "@/api/Client/SapoStoreApi"
import { useQuery } from "@tanstack/react-query"

export const useGetStoreInfo = (enabled?: boolean) => {
    return useQuery( {
        queryKey: [ "sapo_store_info" ],
        queryFn: async () => {
            const res = await SapoStoreApi.getStoreInfo()
            return res?.data
        },
        enabled
    } )
}
