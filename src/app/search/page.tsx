import { SearchContainer } from "./container/SearchContainer"
import React from "react"
import { isLogged } from "@/middleware/checkLogin"

const SearchScreen = async () => {
  const { logged } = await isLogged()

  const serverGetUrl = async (str: string) => {
    "use server"
    try {
      const response = await fetch(str, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error("Failed to fetch data")
      }
      const data = await response.text()
      return data
    } catch (error) {
      return error
    }
  }
  return <SearchContainer serverGetUrl={serverGetUrl} logged={logged} />
}

export default SearchScreen
