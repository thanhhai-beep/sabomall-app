import React from "react"
import { MainContainer } from "@app/profile/container/MainContainer"
// import { checkLogin, isLogged } from "@/middleware/checkLogin"
import { checkLogin } from "@/middleware/checkLogin"

const ScreenProfilePage = async () => {
  // const { logged } = await isLogged()
  await checkLogin();
  return (
    <div className={"h-screen"}>
      <MainContainer/>
    </div>
  )
}

export default ScreenProfilePage
