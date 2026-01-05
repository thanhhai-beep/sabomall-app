import { get } from "lodash"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { AuthApi } from "@api/Server/AuthApi"
import { appConfig } from "@config/app"
import { AccessToken } from "@type/AccessToken"
import { Profile } from "@type/Profile"

interface CheckLoginResult {
  accessToken: string | null
  m1AccessToken: AccessToken | null
  profile: Profile | null
  logged: boolean
  status: number | null
  error: Error | null
}

export async function checkLogin() {
  // console.log("--------------------------------------------------------")
  // console.log("checkLogin()")
  // console.log("--------------------------------------------------------")
  // const accessToken = cookies().get("accessToken")?.value
  // const tenant = cookies().get( "tenant" )?.value

  // if (!accessToken) {
  //   if ( !tenant||tenant === "web" )
  //     redirect( appConfig.webUrl||"https://sabomall.com" )
  // }
  console.log("--------------------------------------------------------")
  console.log("checkLogin()")
  console.log("--------------------------------------------------------")
  const accessToken = cookies().get("accessToken")?.value
  const authenticationUrl = "/open-id"
  const accessDeniedUrl = new URL("/access-denied", appConfig.appUrl).toString()

  if (!accessToken) {
    redirect(authenticationUrl)
  }
  const { status } = await isLogged()
  if (status === 401) {
    redirect(authenticationUrl)
  } else if (status === 403) {
    redirect(accessDeniedUrl)
  }
}

export async function isLogged() {
  const accessToken = cookies().get("accessToken")?.value
  if (!accessToken) {
    return {
      accessToken: null,
      m1AccessToken: null,
      profile: null,
      logged: false,
      status: 401,
      error: null,
    } as CheckLoginResult
  }

  try {
    const promiseProfile = await AuthApi.profile({
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Tenant": appConfig.tenant ?? "",
      },
    })
    
    const promiseAccessTokenM1 = await AuthApi.getAccessToken({
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Tenant": appConfig.tenant ?? "",
      },
    })
    
    const result = await Promise.all([promiseProfile, promiseAccessTokenM1])
    
    return {
      accessToken: accessToken,
      m1AccessToken: result[1]?.data,
      profile: result[0]?.data,
      logged: true,
      status: 200,
      error: null,
    } as CheckLoginResult
  } catch (error) {
    return {
      accessToken: null,
      m1AccessToken: null,
      profile: null,
      logged: false,
      status: get(error, "response.status", null),
      error,
    } as CheckLoginResult
  }
}
