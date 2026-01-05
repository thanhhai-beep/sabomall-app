import { find } from "lodash"
import { useEffect, useRef } from "react"
import { setCookieJson } from "@util/Cookie"
import { localStore } from "@util/LocalStore"

export const useAuthenticationWorker = (accessToken: string) => {
  const workerRef = useRef<Worker>()

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    if (!accessToken) accessToken = localStore.getItem("accessToken") || ""

    workerRef.current = new Worker(new URL("../worker/authentication.worker.ts", import.meta.url))
    workerRef.current.onmessage = (event: MessageEvent<any>) => {
      const response = event.data.payload
      switch (event.data.type) {
        // case "RECEIVE_M1_ACCESS_TOKEN":
        //   localStore.setItem("m1AccessToken", response?.accessToken)
        //   setCookie("m1AccessToken", response?.accessToken, 30)
        //   break

        case "RECEIVE_PROFILE":
          localStore.setJson("loggedUser", response?.profile)
          setCookieJson("loggedUser", response?.profile, 30)
          // @ts-ignore: Add google analytics
          if (typeof window["gtag"] === "function") {
            // @ts-ignore: Add google analytics
            window["gtag"]("event", "user_id", {
              platform: "mobile_web",
              user_id: response?.profile?.id,
            })
          }

          // @ts-ignore __1688_LOGGER_CONFIG has been declared
          if (window.__1688_LOGGER_CONFIG) window.__1688_LOGGER_CONFIG.userId = response?.profile?.id
          break

        case "RECEIVE_EXCHANGE_RATE": {
          const exchangeRates = find(response?.exchangeRates, { code: "CNY/VND" }) || {}
          localStore.setJson("exchangeRates", exchangeRates)
          break
        }

        case "RECEIVE_POLICY":
          localStore.setItem("isPolicy", response?.policy?.alibabaPolicy)
          break
      }
    }

    // const ref = localStore.getItem("ref")
    // workerRef.current?.postMessage({
    //   type: "GET_M1_ACCESS_TOKEN",
    //   payload: {
    //     ref,
    //     accessToken,
    //   },
    // })

    workerRef.current?.postMessage({
      type: "GET_EXCHANGE_RATE",
      payload: {
        accessToken,
      },
    })

    workerRef.current?.postMessage({
      type: "GET_POLICY",
      payload: {
        accessToken,
      },
    })

    workerRef.current?.postMessage({
      type: "GET_PROFILE",
      payload: {
        accessToken,
      },
    })

    const firstLogin = localStore.getItem("firstLogin") ? localStore.getJson("firstLogin") : null
    if (!firstLogin) {
      localStore.setJson("firstLogin", [])
      // @ts-ignore: Add google analytics
      if (typeof window["gtag"] === "function") {
        // @ts-ignore: Add google analytics
        window["gtag"]("event", "first_login", {
          platform: "mobile_web",
        })
      }
    }
  }, [])

  return { workerRef }
}
