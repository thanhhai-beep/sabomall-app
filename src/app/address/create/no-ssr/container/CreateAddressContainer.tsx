"use client"

import dynamic from "next/dynamic"

export const CreateAddressContainer = dynamic(() => import("../../container").then((mod) => mod.CreateAddressContainer), {
  ssr: false,
})
