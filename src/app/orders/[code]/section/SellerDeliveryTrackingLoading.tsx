import React from "react"

function SellerDeliveryTrackingLoading() {
  return (
    <div className="px-2 bg-white pb-2">
      <div className="animate-pulse flex flex-col gap-2 py-2">
        <span className="bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="bg-gray_800 h-4 flex w-full rounded-xl"></span>
      </div>

      <div className="animate-pulse mb-2 flex gap-2">
        <span className="bg-gray_800 h-10 rounded-xl flex w-1/3"></span>
        <span className="bg-gray_800 h-10 rounded-xl flex w-1/3"></span>
        <span className="bg-gray_800 h-10 rounded-xl flex w-1/3"></span>
      </div>

      <div className="rounded-2xl bg-gray_800 w-full grid grid-cols-2 py-4 px-4 gap-2">
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
        <span className="animate-pulse bg-gray_800 h-4 flex w-full rounded-xl"></span>
      </div>
    </div>
  )
}

export default SellerDeliveryTrackingLoading
