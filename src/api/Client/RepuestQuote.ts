import { apiSabominiWithAuth } from "@/util/Api/Client"

const requestQuote = async (formData: any) => {
  try {
    return await apiSabominiWithAuth.post(`/quotation-request/create`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
  } catch (error) {
    return null
  }
}

export const RequestQuoteApi = {
  requestQuote,
}
