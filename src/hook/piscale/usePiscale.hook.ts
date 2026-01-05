import { AxiosError } from "axios"
import lodash from "lodash"
import { useCallback, useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { TPiscaleConnectInfo } from "@/component/PiscaleChat/type"
import { apiClientWithAuth } from "@/util/Api/Client"

export const usePiscale = (enabled = true) => {
  const [error, setError] = useState<AxiosError>()
  const [isFetching, setIsFetching] = useState<boolean>(false)
  const [token, setToken] = useState<any>()

  const fetchPiscaleToken = useCallback(async () => {
    if (enabled) {
      try {
        const response = await apiClientWithAuth.post(`chat/token`)
        const piscaleToken = await lodash.get(response, "data.data.token", "")
        setToken(piscaleToken)
        setIsFetching(false)
        return piscaleToken
      } catch (error: any) {
        setError(error.response)
        setIsFetching(false)
      }
    }
  }, [enabled])

  useEffect(() => {
    fetchPiscaleToken()
  }, [fetchPiscaleToken])

  return {
    token,
    isFetching,
    error,
    fetchPiscaleToken,
  }
}

export const useFetchPiscaleConnectInfo = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ["fetchPiscaleConnectInfo"],
    queryFn: async () => {
      const res = await apiClientWithAuth.get<TPiscaleConnectInfo>(`chat/comuni-connect-info`)
      return res.data
    },
    refetchOnWindowFocus: false,
    enabled,
  })
}
