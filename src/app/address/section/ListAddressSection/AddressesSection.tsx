import { AddressBlock } from "@app/address/section/ListAddressSection/block/AddressBlock"
import { AddressView } from "@type/Address"

interface IProps {
  addresses: AddressView[]
}
export const AddressesSection = (props: IProps) => {
  return (
    <div className={"bg-white"}>
      {props?.addresses?.map((address: any, index: number) => (
        <>
          <AddressBlock address={address} key={index} />
          {props?.addresses?.length - 1 !== index && <div className={"h-0 border-[1px] border-solid border-[#F6F6F6] my-4"}></div>}
        </>
      ))}
    </div>
  )
}
