import React, { type ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return <div className="w-[698px] mx-auto">{children}</div>;
};

export default Container