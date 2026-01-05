
import { AccountApi } from "@/api/Client/AccountApi"
import { useMutation } from "@tanstack/react-query"

export const useRegister=() => useMutation({
  mutationKey: [ "account_register" ],
  mutationFn: ( params: any ) => AccountApi.register( params ),
})