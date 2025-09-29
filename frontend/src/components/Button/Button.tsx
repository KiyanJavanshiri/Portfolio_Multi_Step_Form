import React, { type ReactNode } from "react";

type ButtonProps = {
  href?: string;
  type?: "button" | "submit" | "reset" | undefined;
  className: string;
  onClick?: () => void;
  children: ReactNode;
};

const Button = (props: ButtonProps) => {
  const { type = "button", href, className, onClick, children } = props;

  const Component = href ? "a" : "button";

  return (
    <Component
      type={!href ? type : undefined}
      href={href}
      onClick={onClick}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </Component>
  );
};

export default Button;
