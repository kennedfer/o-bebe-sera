import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  content: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({ content, className = "", ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={
        "px-4 py-2 disabled:pointer-events-none disabled:opacity-50 rounded-lg text-white border-dashed border-2 border-white outline-3 active:scale-95 hover:scale-102 hover:shadow-lg hover:cursor-pointer duration-300 transition-transform " +
        className
      }
    >
      {content}
    </button>
  );
};
