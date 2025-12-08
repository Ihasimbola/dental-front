import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import React, { HTMLAttributes } from "react";

const payementVariant = cva("py-2 px-4 rounded-sm w-fit", {
  variants: {
    variant: {
      green: "bg-[#9cbd9860] text-[#147609]",
      red: "bg-[#cc8e8a6c] text-red",
    },
  },
});
interface Props
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof payementVariant> {
  className?: string;
  label: "Payé" | "Non payé";
}

function PayementStatus({ variant, className, label }: Props) {
  return (
    <div className={cn(payementVariant({ variant }), className)}>
      <p>{label}</p>
    </div>
  );
}

export default PayementStatus;
