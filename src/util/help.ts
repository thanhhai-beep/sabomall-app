import dayjs from "dayjs"
import isBetween from "dayjs/plugin/isBetween"

dayjs.extend(isBetween)
interface Params {
  [key: string]: string | undefined
}

export function parseQueryStringToObject(url: string) {
  if (!url) return
  const splUrl = url.split("?")
  let queryString = splUrl[1]
  if (queryString && queryString.indexOf("?") > -1) {
    queryString = queryString.replace("?", "")
  }
  const params: Params = {}
  let temp, i, l
  // Split into key/value pairs
  const queries = queryString?.split("&")
  // Convert the array of strings into an object
  for (i = 0, l = queries?.length; i < l; i++) {
    temp = queries[i].split("=")
    params[temp[0]] = temp[1]
  }

  if (splUrl[0].indexOf("1688.com") > -1) {
    //https://detail.1688.com/offer/616502441615.html
    if (params?.offerId) {
      return params?.offerId
    }
    const spUrl = url?.split("1688.com/offer/")[1]
    if (!spUrl) return null
    const id = spUrl.split(".html")[0]
    return id
  }
  return null
}
export const is1688ShortLink = (url: string) => {
  return url.includes("qr.1688.com/s/") || url.includes("qr.1688.com/share/")
}

const is1688 = (url: string) => {
  return (
    url.includes("1688.com/offer/") ||
    url.includes("1688.com/offer?id=") ||
    url.includes("detail.1688/") ||
    url.includes("qr.1688.com/s/") ||
    url.includes("detail.m.1688.com/page/index.htm?") ||
    url.includes("qr.1688.com/share/")
  )
}

export const getIdDetail1688 = (url: string) => {
  const parts = url.split(".html")
  const idPart = parts[0]
  const idParts = idPart.split("/")
  const id = idParts[idParts.length - 1]
  return id
}

export const getUrlFromString = (url: string) => {
  const urlRegex = /(((https?:\/\/)|(www\.))[^\s]+)/g
  const matches = url.match(urlRegex)
  if (matches) {
    const str = matches[0]
    if (is1688(url)) {
      return str
    }
  }
  return null
}

export function convertJSONtoSitemapXML(jsonData: { loc: string; lastmod?: string; changefreq?: string; priority?: number }[]) {
  let xmlData = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'

  jsonData.forEach((item) => {
    xmlData += `<url>\n
    <loc>${item.loc}</loc>\n
    <lastmod>${item.lastmod}</lastmod>\n
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
    </url>\n`
  })

  xmlData += "</urlset>"

  return xmlData
}

export const compareBetween = (fromDate: string, toDate: string) => {
  if (!(fromDate || toDate)) return
  return dayjs().isBetween(dayjs(fromDate), dayjs(toDate), undefined, "(]")
}

export const windowCenter = ({ url, title, w, h }: { url: string, title: string, w: number, h: number }) => {
  const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX;
  const dualScreenTop = window.screenTop !== undefined ? window.screenTop : window.screenY;

  const width = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
  const height = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;

  const systemZoom = width / window.screen.availWidth;
  const left = (width - w) / 2 / systemZoom + dualScreenLeft
  const top = (height - h) / 2 / systemZoom + dualScreenTop
  
  window.open(url, title,
    `
    scrollbars=yes,
    width=${w / systemZoom}, 
    height=${h / systemZoom}, 
    top=${top}, 
    left=${left},
    resizable=no
    `
  )
}