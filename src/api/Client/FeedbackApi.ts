import { apiClientWithAuth } from "@util/Api/Client"

const sendSearchFeedback = async (payload: any) => {
  return await apiClientWithAuth.post("/search-feedback", payload)
}

export const FeedbackApi = { sendSearchFeedback }
