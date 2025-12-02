import { cn } from "@/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import React, { ButtonHTMLAttributes, HTMLAttributes, JSX } from "react";

const textVariants = cva("", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      lg: "text-lg",
      md: "text-md",
      xl: "text-xl",
      "2xl": "text-2xl",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      thin: "font-thin",
      bold: "font-bold",
      semibold: "font-semibold",
      extralight: "font-extralight",
      light: "font-light",
    },
    color: {
      white: "text-white",
      black: "text-black",
      primary: "text-primary",
      secondary: "text-secondary",
      gray1: "text-gray1",
      gray2: "text-gray2",
      gray3: "text-gray3",
      gray4: "text-gray4",
    },
  },
  defaultVariants: {
    size: "sm",
    weight: "normal",
    color: "black",
  },
});

interface Props
  extends Omit<
      HTMLAttributes<
        HTMLParagraphElement | HTMLHeadingElement | HTMLOrSVGElement
      >,
      "color"
    >,
    VariantProps<typeof textVariants> {
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  children: React.ReactNode;
}

function AppText(props: Props) {
  const { as = "p", color, size, weight, className, children, ...rest } = props;
  const Tag = as;

  return (
    <Tag
      className={cn(textVariants({ color, size, weight }), className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default AppText;
