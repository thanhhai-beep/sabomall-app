import dynamic from "next/dynamic"

export const FormCreateAddressSection = dynamic(() => import("../../section/FormCreateAddressSection").then((mod) => mod.FormCreateAddressSection), {
  ssr: false,
})
