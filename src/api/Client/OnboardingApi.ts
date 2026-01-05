import { ICategories } from "@/type/Onboarding"
import { apiSabomini, apiSabominiWithAuth } from "@util/Api/Client"

const getCategoriesInterested = async () => {
    try {
        return await apiSabomini.get<ICategories[]>( `sbm/categories/interested` )
    } catch ( error ) {
        return null
    }
}

const submitCategoriesInterested = async (params: string[]) => {
    try {
        return await apiSabominiWithAuth.post<any>( `sbm/categories/interested`, {categoryIds: params} )
    } catch ( error ) {
        return null
    }
}

export const OnboardingApi = {
    getCategoriesInterested,
    submitCategoriesInterested
}
