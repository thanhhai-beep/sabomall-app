import { appConfig } from "@config/app"

// const fetchTokenM1 = async (accessToken: string, ref?: string) => {
//   try {
//     const responseM1AccessToken = await fetch(`${appConfig.apiUrl}/access-token${ref ? "ref=" + ref : ""}`, {
//       headers: {
//         Authorization: "Bearer " + accessToken,
//         "X-Tenant": appConfig.tenant ?? "",
//       },
//       signal: AbortSignal.timeout(60000)
//     })

//     return await responseM1AccessToken.json()
//   } catch (error) {
//     console.debug("fetchTokenM1Error: ", error)
//   }
// }

const fetchProfile = async (accessToken: string) => {
  try {
    const response = await fetch(appConfig.apiDota + "/profile", {
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Tenant": appConfig.tenant ?? "",
      },
    })

    return await response.json()
  } catch (error) {
    console.debug("fetchProfileError: ", error)
  }
}

const fetchExchangeRate = async (accessToken: string) => {
  try {
    const response = await fetch(appConfig.m1ApiUrl + "/exchange_rates/current", {
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Tenant": appConfig.tenant ?? "",
      },
    })

    return await response.json()
  } catch (error) {
    console.debug("fetchExchangeRateError: ", error)
  }
}

const fetchPolicy = async (accessToken: string) => {
  try {
    const response = await fetch(appConfig.apiUrl + "/policy", {
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Tenant": appConfig.tenant ?? "",
      },
    })

    return await response.json()
  } catch (error) {
    console.debug("fetchPolicyError: ", error)
  }
}

addEventListener("message", (event: MessageEvent<any>) => {
  // Call api m1,....
  // Post message to client to save localStorage

  switch (event.data.type) {
    // case "GET_M1_ACCESS_TOKEN":
    //   fetchTokenM1(event.data.payload.accessToken, event.data.payload.ref).then((response) => {
    //     postMessage({
    //       type: "RECEIVE_M1_ACCESS_TOKEN",
    //       payload: {
    //         accessToken: response.accessToken,
    //       },
    //     })
    //   })
    //   break

    case "GET_PROFILE":
      fetchProfile(event.data.payload.accessToken).then((profile) => {
        postMessage({
          type: "RECEIVE_PROFILE",
          payload: {
            profile: profile,
          },
        })
      })
      break

    case "GET_EXCHANGE_RATE":
      fetchExchangeRate(event.data.payload.accessToken).then((exchangeRates) => {
        postMessage({
          type: "RECEIVE_EXCHANGE_RATE",
          payload: {
            exchangeRates: exchangeRates,
          },
        })
      })
      break

    case "GET_POLICY":
      fetchPolicy(event.data.payload.accessToken).then((policy) => {
        postMessage({
          type: "RECEIVE_POLICY",
          payload: {
            policy: policy,
          },
        })
      })
      break
  }
})
