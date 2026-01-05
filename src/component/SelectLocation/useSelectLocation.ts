import { isEmpty } from "lodash"
import { useEffect, useState } from "react"
import { useGetListCountry, useGetListLocation } from "@hook/useAddress"

type InitialLocation = {
  country?: string
  province?: string
  locationLevel1?: string
  locationLevel2?: string
  locationLevel3?: string
  detail?: string
}

export const useSelectLocation = (formRef: any, initialLocation: InitialLocation) => {
  const [locationParams, setLocationParams] = useState({
    countryCode: initialLocation?.country || "",
    provinceCode: initialLocation?.province || "",
    locationLevel1Code: initialLocation?.locationLevel1 || "",
    locationLevel2Code: initialLocation?.locationLevel2 || "",
    locationLevel3Code: initialLocation?.locationLevel3 || "",
  })
  const [loadingLocation, setLoadingLocation] = useState({
    countries: false,
    provinces: false,
    locationLevel1: false,
    locationLevel2: false,
    locationLevel3: false,
  })

  const { data: countriesResponse, isLoading: loadingCountry } = useGetListCountry()
  const { data: provincesResponse, isLoading: loadingProvince } = useGetListLocation(locationParams.countryCode, Boolean(locationParams.countryCode))
  const { data: locationLevel1Response, isLoading: loadingLocationLv1 } = useGetListLocation(locationParams.provinceCode, Boolean(locationParams.provinceCode))
  const { data: locationLevel2Response, isLoading: loadingLocationLv2 } = useGetListLocation(locationParams.locationLevel1Code || "", Boolean(locationParams.locationLevel1Code))
  const { data: locationLevel3Response, isLoading: loadingLocationLv3 } = useGetListLocation(locationParams.locationLevel2Code || "", Boolean(locationParams.locationLevel2Code))

  const [locationSuggest, setLocationSuggest] = useState({
    countries: countriesResponse?.data || [],
    provinces: provincesResponse?.data || [],
    locationLevel1: locationLevel1Response?.data || [],
    locationLevel2: locationLevel2Response?.data || [],
    locationLevel3: locationLevel3Response?.data || [],
  })

  useEffect(() => {
    setLocationSuggest((prevState) => ({
      ...prevState,
      countries: countriesResponse?.data || [],
      provinces: provincesResponse?.data || [],
      locationLevel1: locationLevel1Response?.data || [],
      locationLevel2: locationLevel2Response?.data || [],
      locationLevel3: locationLevel3Response?.data || [],
    }))
    setLoadingLocation((prevState) => ({
      ...prevState,
      countries: loadingCountry,
      provinces: loadingProvince,
      locationLevel1: loadingLocationLv1,
      locationLevel2: loadingLocationLv2,
      locationLevel3: loadingLocationLv3,
    }))
  }, [
    countriesResponse,
    provincesResponse,
    locationLevel1Response,
    locationLevel2Response,
    locationLevel3Response,
    loadingCountry,
    loadingLocationLv1,
    loadingLocationLv2,
    loadingLocationLv3,
    loadingProvince,
  ])

  useEffect(() => {
    if (!isEmpty(initialLocation))
      formRef.setFieldsValue({
        country: initialLocation?.country || "",
        province: initialLocation?.province || "",
        locationLevel1: initialLocation?.locationLevel1 || "",
        locationLevel2: initialLocation?.locationLevel2 || "",
        locationLevel3: initialLocation?.locationLevel3 || "",
        detail: initialLocation?.detail || "",
      })
  }, [initialLocation, formRef])

  return {
    setLocationParams,
    locationSuggest,
    loadingLocation,
  }
}
