"use client"

import { omit } from "lodash"
import NextLink, { LinkProps } from "next/link"
import React, { HTMLProps, PropsWithChildren, useEffect } from "react"
import { setCookie } from "@util/Cookie"

type Props = LinkProps & HTMLProps<HTMLAnchorElement> & PropsWithChildren

export const Link = (props: Props) => {
  useEffect(() => {
    setCookie("parentUrl", window.location.href, 30)
  }, [])

  return <NextLink {...omit(props, "ref")} />
}
