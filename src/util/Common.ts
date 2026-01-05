import { notification } from "antd"
import { forEach, isEmpty, isObject } from "lodash"
import numeral from "numeral"
import { css } from "@emotion/css"
import { LocationView } from "@type/Address"

export const randomIntFromInterval = (min: number, max: number) => {
  // min and max included
  return Math.floor(Math.random() * (max - min + 1) + min)
}

export const CURRENCY_CNY = "¥"
export const CURRENCY_VND = "₫"

export const convertNumberToCurrency = (text: string | number) => {
  if (text === "") return ""
  if (text === 0 || text === "0") return 0
  return text.toString().includes(".")
    ? parseFloat(text.toString())
        .toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    : text
        .toString()
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export const numberParser = (value: any) => {
  return value?.toString()?.replace(/[-’/`~!#*$@_%+=.,^&(){}[\]|;:"'<>?\\]/g, "")
}

export const isChinese = (text: string): boolean => {
  const chineseRegex = /[\u4E00-\u9FFF\u3400-\u4DFF\uF900-\uFAFF]/
  return chineseRegex.test(text)
}

export const numberFormatter = (value: number | string, thousandSeparator: string = ".") => {
  value = `${value}`.replace(",", "")
  // Nếu là số thập phân
  if (`${value}`.indexOf(".") >= 0) {
    const arr = `${value}`.split(".")
    return arr.map((x) => x.replace(/\B(?=(\d{3})+(?!\d))/g, ",")).join(".")
  }

  return `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator)
}

export interface Variant {
  [key: string]: [value: string]
}

export const renderVariant = (variant: Variant) => {
  if (isObject(variant)) {
    const text: Array<string> = []
    forEach(variant, (value, key) => {
      text.push(`${key}: ${value}`)
    })

    return text.join(", ")
  }
  return ""
}

export const filterOption = (input: any, option: any) => {
  return (option?.children ?? "")?.toLowerCase().includes(input?.toLowerCase())
}

export const filterSort = (optionA: any, optionB: any) => {
  return (optionA?.children ?? "").toLowerCase().localeCompare((optionB?.children ?? "").toLowerCase())
}

export const parseFloatNumber = (value: any) => {
  if (value) {
    return parseFloat(value?.toString()?.replace(/[-&/\\#,+()$~%'":*?<>{}]/g, "")).toFixed(2)
  }
  return 0
}

export const randomEmail = ({ domain }: { domain: string }) => {
  const chars = "abcdefghijklmnopqrstuvwxyz1234567890"
  let string = ""
  for (let ii = 0; ii < 15; ii++) {
    string += chars[Math.floor(Math.random() * chars.length)]
  }
  return string + "@" + (domain || "gmail.com")
}
export const copy = (value: string) => {
  navigator.clipboard.writeText(value)
  notification.success({ message: "Sao chép thành công" })
}
export const capitalizedString = (value: string | null | undefined) => {
  if (!value) return ""
  if (value.length === 1) return value.toUpperCase()
  return `${value.charAt?.(0)?.toUpperCase()}${value.slice?.(1)}`
}

export const removeVietnameseAccents = (str: string | any) => {
  if (!str) return ""
  str = str.toLowerCase()
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a")
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e")
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i")
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o")
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u")
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y")
  str = str.replace(/đ/g, "d")

  return str.replace(/\s+/g, "-")
}

export const is1688 = (url: string) => {
  return url.match(/.1688.com\/offer/) || url.match(/detail.1688/)
}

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

/**
 * Pagination Array
 * @param array - array to paginate
 * @param page_size - number of item per page
 * @param page_number - page number
 * @returns
 */

export const paginationArray = (array: any, page_size: number, page_number: any) => {
  return array.slice((page_number - 1) * page_size, page_number * page_size)
}

export const categoryImagesFake = [
  "https://img.alicdn.com/tfs/TB1oy6wCFzqK1RjSZFoXXbfcXXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1oy6wCFzqK1RjSZFoXXbfcXXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1lT6uCHrpK1RjSZTEXXcWAVXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1eajwCIbpK1RjSZFyXXX_qFXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1rTPCCIfpK1RjSZFOXXa6nFXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1oY6yCQPoK1RjSZKbXXX1IXXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1eJHtCNTpK1RjSZR0XXbEwXXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1oy6wCFzqK1RjSZFoXXbfcXXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1lFVQG1H2gK0jSZJnXXaT1FXa-216-216.jpg",
  "https://img.alicdn.com/imgextra/i4/O1CN01sU4ZnR1YD2NfD7IoO_!!6000000003024-0-tps-240-240.jpg",
  "https://img.alicdn.com/imgextra/i3/O1CN01PsWKlD215MbRfVWvP_!!6000000006933-0-tps-240-240.jpg",
  "https://img.alicdn.com/tfs/TB1i7boCSzqK1RjSZFHXXb3CpXa-130-130.png",
  "https://gw.alicdn.com/tfs/TB1.YhwixTpK1RjSZFGXXcHqFXa-130-130.jpg",
  "https://gw.alicdn.com/tfs/TB1Nq_NCHvpK1RjSZFqXXcXUVXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1S5zncVY7gK0jSZKzXXaikpXa-240-240.jpg",
  "https://img.alicdn.com/tfs/TB1RTLKh3HqK1RjSZFgXXa7JXXa-130-130.png",
  "https://img.alicdn.com/tfs/TB1PZgwMXT7gK0jSZFpXXaTkpXa-216-216.jpg",
  "https://img.alicdn.com/imgextra/i3/O1CN01hUYdSh1cBRXZCgjyU_!!6000000003562-0-tps-240-240.jpg",
]

export const getRandomNumber = (n: number) => {
  return Math.floor(Math.random() * (n + 1))
}

export const getSearchParamsValues = (searchParams: URLSearchParams) => {
  const temp: any = {}
  if (searchParams && searchParams instanceof URLSearchParams)
    searchParams.forEach((value: any, key: string) => {
      temp[key] = value
    })
  return temp
}

export const flattenTree = (tree: any[]) => {
  const result: any[] = []

  function flatten(node: any) {
    result.push({ ...node })

    if (node.childs) {
      for (const child of node.childs) {
        flatten(child)
      }
    }
  }

  flatten(tree)

  return result
}
export const moneyFormatterByCurrency = (value: number, currency?: string) => {
  const formatTemp = "0[.]000"
  if (currency === "CNY") {
    return [numeral(value).format(formatTemp), " ¥"].join()
  } else if (currency === "VND") {
    return [numeral(value).format(formatTemp), " đ"].join()
  }

  return numeral(value).format(formatTemp)
}

export const getUrlExtension = (url: any) => {
  if (url) return url.split(/[#?]/)[0].split(".").pop().trim()
}

export const transformUniqueArr = (inputArr: any[]) => {
  const uniqueArr = []
  const seen = new Set()

  for (const item of inputArr) {
    const itemString = JSON.stringify(item)
    if (!seen.has(itemString)) {
      seen.add(itemString)
      uniqueArr.push(item)
    }
  }
  return uniqueArr
}

export const objectSortedByPropertyValueLength = (inputObject: any) => {
  const sortedObject = Object.keys(inputObject)
    .sort((a, b) => inputObject[a].length - inputObject[b].length)
    .reduce((acc: any, key) => ((acc[key] = inputObject[key]), acc), {})
  return sortedObject
}

// Hàm kiểm tra xem một đối tượng có tồn tại trong mảng hay không
export const objectExistsInArray = (objInput: any, arr: any) => {
  for (const obj of arr) {
    if (arraysEqual(obj.variantProperties, objInput.variants)) {
      return true
    }
  }
  return false
}

// Hàm so sánh hai mảng thuộc tính variantProperties
export const arraysEqual = (arr1: any, arr2: any) => {
  if (arr1.length !== arr2.length) {
    return false
  }
  for (let i = 0; i < arr1.length; i++) {
    if (JSON.stringify(arr1[i]) !== JSON.stringify(arr2[i])) {
      return false
    }
  }
  return true
}

export const groupObjectsByFirstVariant = (objects: any) => {
  const groupedObjects: any = {}

  objects.forEach((object: any) => {
    const firstVariant = object.variants[0]
    const variantKey = firstVariant.value // Sử dụng giá trị của phần tử đầu tiên làm key

    if (!groupedObjects[variantKey]) {
      groupedObjects[variantKey] = []
    }

    groupedObjects[variantKey].push(object)
  })

  return groupedObjects
}

export const findSalePriceByQuantity = (data: any, quantity: number) => {
  for (const item of data) {
    const { minQuantity, maxQuantity, salePrice } = item

    if ((minQuantity === null || quantity >= minQuantity) && (maxQuantity === null || quantity <= maxQuantity)) {
      return salePrice
    }
  }
  return null
}

export const queryStringParams = (object: any) => {
  const queryString = new URLSearchParams(object as any).toString()
  return queryString
}

export const convertCountProducts = (count: number) => {
  return count < 1000 ? count.toString() : (count / 1000).toFixed(1).replace(".0", "") + "k"
}

export const extractLinks = (inputString: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  const matches = inputString.match(urlRegex)
  return matches ? matches : []
}

export const replaceLinks = (inputString: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  return inputString.replace(urlRegex, '<a href="$&" target="blank" rel="noreferer">$&</a>')
}

export const renderMinQuantity = (arrays: any) => {
  const finalArrays = []
  if (!isEmpty(arrays)) {
    for (let i = 0; i < arrays.length; i++) {
      if (i === 0) {
        finalArrays.push(`${arrays[i]}`)
      } else if (i === arrays.length - 1) {
        finalArrays.push(`${arrays[i]}`)
      } else {
        finalArrays.push(`${arrays[i]}`)
      }
    }
  } else {
    finalArrays.push(`2`)
  }
  return finalArrays
}

export const flattenLocation = (location: LocationView) => {
  const result: LocationView[] = []

  const flattenRecursive = (loc: LocationView) => {
    result.push({
      ...loc,
      parent: undefined,
    })

    if (loc?.parent) {
      flattenRecursive(loc?.parent)
    }
  }

  flattenRecursive(location)
  return result.reverse()
}

export const findLocationWithLevel = (object: any, keyParent: string, key: string) => {
  let r
  if (!isEmpty(object)) {
    if (object?.type === key) {
      return object?.code
    } else {
      Object.keys(object).some(function (k) {
        if (k === keyParent) {
          if (typeof object[k] === "object") {
            r = findLocationWithLevel(object[k], keyParent, key)
            return !!r
          }
        }
      })
      return r
    }
  }
  return undefined
}

export const findLocation = (obj: LocationView | undefined) => {
  let r
  if (!isEmpty(obj)) {
    if (obj?.type === "COUNTRY") {
      return obj?.code
    } else {
      Object.keys(obj).some(function (k) {
        if (k === "parent") {
          if (typeof obj[k] === "object") {
            r = findLocation(obj[k])
            return !!r
          }
        }
      })
      return r
    }
  }
  return undefined
}

export const formatNumber = (n: number) => {
  return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export const checkPhone = (phone: any, country?: string) => {
  // Số có 0 ở đầu, nhập 10 số
  const regexVietnamWithLeadingZero = /^0\d{9}$/
  // Số không có 0 ở đầu, nhập 9 số
  const regexVietnamWithoutLeadingZero = /^[1-9]\d{8}$/
  // Đầu số là 1 và tổng cộng 11 số
  const regexChina = /^1\d{10}$/

  if (country === "CN") return regexChina.test(phone)
  if (country === "VN") return regexVietnamWithLeadingZero.test(phone) || regexVietnamWithoutLeadingZero.test(phone)
  return regexVietnamWithLeadingZero.test(phone) || regexVietnamWithoutLeadingZero.test(phone) || regexChina.test(phone)
}

export const classFormItem = css({
  ".ant-form-item-label": {
    label: {
      padding: "0 !important",
      fontFamily: "Roboto, system-ui, sans-serif; !important",
      "&:before": {
        display: "none !important",
      },
      lineHeight: "0 !important",
    },
    lineHeight: "0 !important",
    padding: "0 !important",
  },
  ".ant-form-item-explain-warning": {
    fontSize: "12px !important",
    fontFamily: "Roboto, system-ui, sans-serif; !important",
  },
  ".ant-form-item-explain-error": {
    marginTop: "4px !important",
    fontSize: "12px !important",
    marginBottom: "8px !important",
    fontFamily: "Roboto, system-ui, sans-serif; !important",
  },
})

export const getLinkProductTmall = (id: any) => {
  return `https://detail.tmall.com/item.htm?id=${id}&itemIds=${id}`
}

export const getLinkProductTaoBao = (id: any) => {
  return `https://item.taobao.com/item.htm?id=${id}&itemIds=${id}`
}

export const isJsonString = (str: string | undefined) => {
  if (!str) {
    return false
  }
  try {
    JSON.parse(str)
  } catch (e) {
    return false
  }
  return true
}
