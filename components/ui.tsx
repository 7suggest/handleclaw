"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

export const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}: any) => {
  const baseStyle =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2";
  const variants = {
    primary: "bg-red-600 text-zinc-50 hover:bg-red-500 cursor-pointer",
    secondary: "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 cursor-pointer",
    outline:
      "border border-zinc-700 bg-transparent hover:bg-zinc-800 text-zinc-100 cursor-pointer",
    ghost: "hover:bg-zinc-800 hover:text-zinc-100 text-zinc-400 cursor-pointer",
  };
  return (
    <button
      className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-zinc-100 shadow-sm ${className}`}
  >
    {children}
  </div>
);

export const FAQItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="bg-zinc-950 border-zinc-800 overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 hover:bg-zinc-900/50 transition-colors text-left focus:outline-none cursor-pointer"
      >
        <div className="flex gap-4 items-center pr-4">
          <HelpCircle className="h-6 w-6 text-red-500 shrink-0" />
          <h3 className="text-lg font-bold text-zinc-100">{question}</h3>
        </div>
        <ChevronDown
          className={`h-5 w-5 text-zinc-500 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 md:px-18 pt-0 text-zinc-400 leading-relaxed">
            {answer}
          </div>
        </div>
      </div>
    </Card>
  );
};
