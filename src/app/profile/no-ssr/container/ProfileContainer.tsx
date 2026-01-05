import dynamic from "next/dynamic"

export const ProfileContainer = dynamic(() => import("../../container/ProfileContainer").then((mod) => mod.ProfileContainer), {
  ssr: false,
})
