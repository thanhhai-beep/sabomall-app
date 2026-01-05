import dynamic from "next/dynamic"

export const AddressSection = dynamic(() => import("../section/AddressSection").then((mod) => mod.AddressSection), {
  ssr: false,
})
