import AppText from "@/app/_components/display/AppText";
import React from "react";

interface Props {
  diagName: string;
}

function DiagnosticItem({ diagName }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 bg-black rounded-full"></div>
      <AppText>{diagName}</AppText>
    </div>
  );
}

export default DiagnosticItem;
