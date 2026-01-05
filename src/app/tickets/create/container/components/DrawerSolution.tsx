import { isArray } from "lodash"
import React from "react"
import { css } from "@emotion/css"
import { faXmark } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Drawer } from "@/component/DesignSystem/Basic/Drawer"
import { TSolution } from "@/type/Ticket"

type Props = {
  isOpen: boolean
  solutions: TSolution[] | undefined
  handleChangeOpenDrawer: () => void
  handleChangeSelectedSolution: (code: TSolution) => void
  selectedSolution: TSolution | undefined
}

export const DrawerSolution: React.FC<Props> = ({ isOpen, solutions, handleChangeOpenDrawer, handleChangeSelectedSolution, selectedSolution }) => {
  return (
    <Drawer
      rootClassName={css`
        .ant-drawer-body {
          padding: 8px 0 8px;
        }
      `}
      className="flex flex-col"
      placement={"bottom"}
      closable={false}
      onClose={handleChangeOpenDrawer}
      open={isOpen}
      key={"bottom"}
    >
      <div className="w-full flex mb-4 px-2">
        <div className="font-semibold text-base mx-auto w-fit">Phương án xử lý</div>
        <FontAwesomeIcon onClick={handleChangeOpenDrawer} className="text-xl text-gray_300" icon={faXmark} />
      </div>
      <div className="mt-4">
        <ul className="list-none m-0 p-0">
          {isArray(solutions) &&
            solutions?.map((solution: TSolution, index) => (
              <li
                key={solution.code}
                onClick={() => {
                  handleChangeSelectedSolution(solution)
                  solution.code !== selectedSolution?.code && handleChangeOpenDrawer()
                }}
                className={`text-start text-gray_600 text-sm px-2 py-3 ${selectedSolution?.code === solution?.code && "bg-primary bg-opacity-10"} ${
                  solutions.length - 1 !== index && "border-b border-b-neutral_300"
                }`}
              >
                {solution.name}
              </li>
            ))}
        </ul>
      </div>
    </Drawer>
  )
}
