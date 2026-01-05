import { Steps, StepsProps } from "antd"
import classNames from "classnames"
import PROCESSING_VECTOR from "public/icons/vector_progress_1.svg"
import React from "react"
import { css } from "@emotion/css"
import { faChalkboardUser, faClipboardList, faFileCheck, faMoneyCheckDollar, faXmarkToSlot } from "@fortawesome/pro-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

const iconMapping: { [key: string]: any } = {
  NEW: faClipboardList,
  PROCESSING: faChalkboardUser,
  REJECT: faXmarkToSlot,
  REFUND: faMoneyCheckDollar,
  ARCHIVED: faFileCheck,
  RESULT: faFileCheck,
}

const customDot: StepsProps["progressDot"] = (_dot, info: any) => {
  const code = info?.title?.key || ""
  const { status } = info

  return (
    <div className={classNames("", status === "wait" ? "font-light !text-[#7D7E7E]" : "")}>
      <span>
        <FontAwesomeIcon icon={iconMapping[code]} className={classNames(status === "finish" ? "fa-regular" : "fa-light", code === "NEW" ? "pl-2" : "")}></FontAwesomeIcon>
      </span>
    </div>
  )
}

type TicketProgressStyledProps = {} & StepsProps

function TicketProgressStyled(props: TicketProgressStyledProps) {
  return (
    <>
      <Steps
        {...props}
        responsive={false}
        progressDot={customDot}
        className={classNames(
          "w-[99%]",
          ticketStatesClassnames,
          css({
            ".ant-steps-item": {
              maxWidth: props.items && props.items?.length > 2 ? `33%` : `100%`,
              ".ant-steps-item-tail::after": {
                marginInlineStart: props.items && props.items?.length > 2 ? `8px !important` : `20px !important`,
              },
              ".ant-steps-item-icon": {
                marginInlineStart: props.items && props.items?.length > 2 ? `56px !important` : `58px !important`,
              },
            },
          })
        )}
      />
    </>
  )
}

const ticketStatesClassnames = css({
  ".ant-steps-item": {
    // width: `30%`,
  },
  ".ant-steps-item-container": {
    ".ant-steps-item-tail": {
      marginTop: `3px !important`,
    },

    ".ant-steps-item-tail::after": {
      width: `calc(100% - 24%) !important`,
      marginInlineStart: `-6px !important`,
    },

    ".ant-steps-item-content": {
      marginInlineStart: `0`,
      paddingTop: `0`,
      // width: `100%`,
      // maxWidth: `134px`,

      ".ant-steps-item-title": {
        fontSize: `12px`,
        fontWeight: `400`,
      },

      ".ant-steps-item-description": {
        fontSize: `10px`,
        fontWeight: `400`,
        marginTop: `2px`,
      },
    },
  },

  ".ant-steps-item-progress .ant-steps-item-container": {
    ".ant-steps-item-content .ant-steps-item-title": {
      fontWeight: `500`,
    },

    ".ant-steps-item-icon": {
      i: {
        fontWeight: 500,
      },
    },

    ".ant-steps-item-tail::after": {
      backgroundImage: `url(${PROCESSING_VECTOR.src}) !important`,
      backgroundSize: "cover",
      backgroundRepeat: `no-repeat`,
      backgroundColor: `transparent !important`,
      background: `center no-repeat`,
    },
  },

  ".ant-steps-item-finish .ant-steps-item-container": {
    ".ant-steps-item-content .ant-steps-item-title": {
      fontWeight: `500`,
    },

    ".ant-steps-item-icon": {
      i: {
        fontWeight: 500,
      },
    },
  },
})

export default TicketProgressStyled
