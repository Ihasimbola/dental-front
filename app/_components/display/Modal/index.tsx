"use client";

import { AppButton } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React from "react";
import { createPortal } from "react-dom";

interface Props {
  children: React.ReactNode;
  className?: string;
}

function ModalContainer({ children, className }: Props) {
  const router = useRouter();
  return (
    <div className="w-screen h-screen flex justify-center items-center fixed top-0 left-0 z-20 p-20">
      <div
        className="w-screen h-screen fixed top-0 left-0 bg-black/50 z-30"
        onClick={() => router.back()}
      ></div>
      <div className="w-fit h-fit bg-white relatie z-40">{children}</div>
    </div>
  );
}

function Modal({ children, className }: Props) {
  return createPortal(
    <ModalContainer className={className}>{children}</ModalContainer>,
    document.body
  );
}

export default Modal;
