import { css, keyframes } from "@emotion/css"

const slideUp = keyframes`
  from {
    transform: translateY(100%);
  }

  to {
    transform: translateY(0);
  }
`

const slideDown = keyframes`
  from {
    transform: translateY(0%);
  }

  to {
    transform: translateY(100%);
  }
`

export const modalOverlay = css`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.12);
  z-index: 1000;
  transition: opacity 0.6s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: end;
`

export const modalContent = css`
  z-index: 9999;
  transform: translateY(100%);
  animation: ${slideUp} 0.3s ease-out forwards;
  margin-left: auto;
  margin-right: auto;
  position: relative;
  left: 0;
  bottom: 0;
  background: white;
  box-shadow: 0 -1px 6px rgba(16, 24, 40, 0.1);
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  padding: 16px;
  width: 100%;
`
export const modalClosing = css`
  animation: ${slideDown} 0.6s ease-in-out;
`
