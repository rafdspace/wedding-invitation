import { css } from "@emotion/react";

export const styGiveCard = css`
  border-radius: 4px;
  border: 1px solid #a99d87;
  background-image: linear-gradient(60deg, #ffffff7d 0%, #e2b74426 100%);
  margin: 24px 0;
  padding: 12px 0;

  .bank-name {
    margin: 0 0 10px;
    font-size: 22px;
    font-weight: 600;
  }

  .bank-number {
    font-size: 16px;
    letter-spacing: 0.7px;
    font-weight: 600;
    margin: 0;
  }

  .bank-owner {
    font-size: 16px;
    letter-spacing: 0.7px;
    margin: 0;
  }
`;
