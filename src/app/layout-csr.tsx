"use client"

import React from "react"
import { AgreePolicy } from "@component/AgreePolicy"
// import { VerifyPhoneNumberPolicy } from "@component/VerifyPhoneNumberPolicy"
import { Profile } from "@type/Profile"

interface Props {
  agreePolicy: boolean
  verifyPhone: boolean
  profile: Profile
}

export const LayoutCsr = (props: Props) => {
  const { agreePolicy, verifyPhone } = props

  if (!agreePolicy && verifyPhone) {
    return <AgreePolicy />
  }

  // if (!verifyPhone) {
  //   return <VerifyPhoneNumberPolicy phoneNumber={profile?.mobile} agreePolicy={agreePolicy} />
  // }

  return <></>
}
