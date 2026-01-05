import { SCREEN_CONTEXT_MAPPING } from "./const"
import { cloneDeep, find } from "lodash"
import { usePathname, useSearchParams } from "next/navigation"
import { useMemo } from "react"

export const useGetScreenContextByPathname = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const screenContextValue = useMemo(() => {
    const finderFunction: (...arg: any) => any = (pathnameInput?: string) => {
      const screenContextTemp: any = find(SCREEN_CONTEXT_MAPPING, ({ path }) => path === pathnameInput)
      if (screenContextTemp) {
        const tempObject = cloneDeep(screenContextTemp)

        if (tempObject.flagSearchParams) {
          const searchParam = searchParams.get(tempObject.flagSearchParams.key)

          const tempFlag = find(tempObject.flagSearchParams.flagContext, ({ keys }) => keys.includes(searchParam?.split(",")[0]))

          if (tempFlag)
            return {
              screenContext: tempFlag.screenContext,
              suggestionText: tempFlag.suggestionText,
            }
          else
            return {
              screenContext: tempObject.flagSearchParams?.flagContext?.[0].screenContext,
              suggestionText: tempObject.flagSearchParams?.flagContext?.[0].suggestionText,
            }
        }
        return { screenContext: tempObject.screenContext, suggestionText: tempObject.suggestionText }
      }
    }

    const existedContextObj = find(SCREEN_CONTEXT_MAPPING, ({ path }) => path === pathname)
    if (existedContextObj) return finderFunction(pathname)
    else {
      const pnTemp = pathname.split("/")
      if (pathname !== "/" && pnTemp.length > 2) {
        pnTemp.splice(-1, 1, ":code")
        return finderFunction(pnTemp.join("/"))
      }
    }
  }, [pathname, searchParams])

  return {
    screenContextValue: screenContextValue?.screenContext,
    screenSuggestionValue: screenContextValue?.suggestionText,
  }
}
