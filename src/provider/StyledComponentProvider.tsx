"use client"

import { useServerInsertedHTML } from "next/navigation"
import React, { useState } from "react"
import { ServerStyleSheet, StyleSheetManager } from "styled-components"

// import { createCache, extractStyle, StyleProvider } from "@ant-design/cssinjs"
// import type Entity from "@ant-design/cssinjs/es/Cache"
// import emotionCreateCache from "@emotion/cache"
// import { CacheProvider as EmotionCacheProvider } from "@emotion/react"

// export const AntdStyledComponentProvider = ({ children }: React.PropsWithChildren) => {
//   const cache = React.useMemo<Entity>(() => createCache(), [])
//   const isServerInserted = React.useRef<boolean>(false)
//   useServerInsertedHTML(() => {
//     // avoid duplicate css insert
//     if (isServerInserted.current) {
//       return
//     }
//     isServerInserted.current = true
//     return <style id="antd" dangerouslySetInnerHTML={{ __html: extractStyle(cache, true) }} />
//   })
//   return <StyleProvider cache={cache}>{children}</StyleProvider>
// }

export function StyledComponentsProvider({ children }: { children: React.ReactNode }) {
  // Only create stylesheet once with lazy initial state
  // x-ref: https://reactjs.org/docs/hooks-reference.html#lazy-initial-state
  const [styledComponentsStyleSheet] = useState(() => new ServerStyleSheet())

  useServerInsertedHTML(() => {
    const styles = styledComponentsStyleSheet.getStyleElement()
    styledComponentsStyleSheet.instance.clearTag()
    return <>{styles}</>
  })

  if (typeof window !== "undefined") return <>{children}</>

  return <StyleSheetManager sheet={styledComponentsStyleSheet.instance}>{children}</StyleSheetManager>
}
