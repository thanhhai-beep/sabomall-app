"use client"

import { ProductCardSkeleton } from "../ProductCard"
import { map, times } from "lodash"
import React, { useEffect, useRef } from "react"

// TODO: fix this
export const SkeletonLoading = ({
  fetchData,
  loading,
  size,
  hasMode = true,
  keyProps,
  children,
}: {
  fetchData: () => void
  loading: boolean
  size?: number
  hasMode?: boolean
  keyProps?: string
  children?: React.ReactNode
}) => {
  const observerTarget = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!loading) fetchData()
        }
      },
      {
        threshold: 1,
      }
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => {
      if (observer) {
        observer.disconnect()
      }
    }
  }, [loading, fetchData])

  return hasMode ? (
    <>
      {loading && (
        <>
          {map(times(size ?? 10), (i) => {
            return children ? children : <ProductCardSkeleton key={i + (keyProps || "")} />
          })}
        </>
      )}
      <div ref={observerTarget}></div>
    </>
  ) : (
    <div></div>
  )
}
