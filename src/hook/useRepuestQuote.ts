import { RequestQuoteApi } from "@/api/Client/RepuestQuote"
import { useMutation } from "@tanstack/react-query"

export const useRequestQuote = () => useMutation({
    mutationKey: [ "request_quote" ],
    mutationFn: ( formData: any ) => {
        return RequestQuoteApi.requestQuote( formData );
    },
})
