import { cookies } from "next/headers"
import { PolicyApi } from "@api/Server/PolicyApi"
import { appConfig } from "@config/app"

export async function checkPolicy() {
  const accessToken = cookies().get("accessToken")?.value

  try {
    const response = await PolicyApi.getPolicy({
      headers: {
        Authorization: "Bearer " + accessToken,
        "X-Tenant": appConfig.tenant ?? "",
      },
    })

    return response?.data
  } catch (error) {
    console.error("Error in checkPolicy.ts", error)
    return false
  }
}
