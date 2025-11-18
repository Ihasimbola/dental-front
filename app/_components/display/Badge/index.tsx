import { cva, VariantProps } from "class-variance-authority";
import React, { HTMLAttributes } from "react";
import AppText from "../AppText";
import { cn } from "@/lib/utils";

export enum RDVStatusEnum {
  PENDING = "En cours",
  FINISHED = "Terminé",
  CANCELED = "Annulé",
  REPORTED = "Reporté",
  UPCOMING = "A venir",
}

const badgeVariants = cva(
  "px-3 py-1.5 rounded-2xl w-fit hover:cursor-pointer",
  {
    variants: {
      variant: {
        PENDING: "bg-yellow",
        FINISHED: "bg-green",
        CANCELED: "bg-red",
        UPCOMING: "bg-primary",
        REPORTED: "bg-gray1",
      },
    },
  }
);

interface Props
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  status: keyof typeof RDVStatusEnum;
  className?: string;
}

function Badge(props: Props) {
  const { status, variant, className } = props;

  return (
    <div className={cn(badgeVariants({ variant }), className)}>
      <AppText color="white" weight="semibold">
        {RDVStatusEnum[status]}
      </AppText>
    </div>
  );
}

export default Badge;
