/** @jsxImportSource @emotion/react */
import React, { FC, MouseEvent, ReactNode } from "react";
import { SerializedStyles } from "@emotion/react";

import { styButton } from "./styles";

interface ButtonProps {
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
  customStyles?: SerializedStyles;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const Button: FC<ButtonProps> = ({
  onClick = () => undefined,
  children,
  customStyles,
  disabled,
  type,
}) => {
  return (
    <button
      css={[styButton, customStyles]}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
