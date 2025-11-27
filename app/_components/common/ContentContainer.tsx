import { cn } from "@/lib/utils";
import React from "react";

interface Props {
  children: React.ReactNode;
  className?: string;
}

function ContentContainer(props: Props) {
  const { children, className } = props;

  return <div className={cn(className, "p-4")}>{children}</div>;
}

export default ContentContainer;
