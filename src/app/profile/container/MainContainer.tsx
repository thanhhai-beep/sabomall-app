"use client"

import React from "react"
import { ProfileContainer } from "@app/profile/no-ssr/container/ProfileContainer"
// import { BottomTab } from "@component/BottomTab"

interface Props {
  // logged: boolean
}

export const MainContainer: React.FC<Props> = () => {
  return (
    <div className={"h-screen"}>
      <ProfileContainer />
      {/* <BottomTab activeKey="profile" logged={logged} /> */}
    </div>
  )
}
