import { css } from "@emotion/react";

export const styLangSelectorWrapper = css`
  position: fixed;

  width: 32px;
  height: 32px;
  background-color: #a99d87;
  bottom: 6.5%;
  left: 8%;
  transform: translate(-50%, 50%);
  border-radius: 4px;
  border: 2px solid #a99d87;
  text-align: center;
  line-height: 32px;
  color: #f9f9f9;
  z-index: 1;
  cursor: pointer;
  font-size: 12px;

  > div {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-transform: uppercase;
  }
`;
