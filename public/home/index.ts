export const CATEGORY = "/home/category.png"
export const LOGO_SABO = "/home/logo_sabo.png"
export const getIconCategory = (code: string) => {
  switch (code) {
    case "all":
      return CATEGORY
    case "thoitrangnu":
      return "/home/thoitrangnu.png"
    case "thoitrangnam":
      return "/home/thoitrangnam.png"
    case "phukienthoitrang":
      return "/home/phukienthoitrang.png"
    case "lamdep":
      return "/home/lamdep.png"
    case "dogiadungdientu":
      return "/home/dogiadungdientu.png"
    case "me&be":
      return "/home/me&be.png"
    case "dochoitreem":
      return "/home/dochoitreem.png"
    case "chamsocsuckhoe":
      return "/home/chamsocsuckhoe.png"
    case "dolambep":
      return "/home/dolambep.png"
    case "phukiencongnghe":
      return "/home/phukiencongnghe.png"

    default:
      return "/favicon.ico"
  }
}
