import { OnboardingApi } from "@/api/Client/OnboardingApi"
import { useMutation, useQuery } from "@tanstack/react-query"

export const useGetCategoriesInterested = () => {
    return useQuery( {
        queryKey: [ "categories_interested" ],
        queryFn: async () => {
            const res = await OnboardingApi.getCategoriesInterested()
            return res?.data
        },
    } )
}

export const useSubmitCategoriesInterested=() => useMutation({
    mutationKey: [ "submit_categories_interested" ],
    mutationFn: ( params: string[] ) => OnboardingApi.submitCategoriesInterested( params ),
})
