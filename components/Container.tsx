import { CSSProperties, ReactNode } from "react";

export default function Container({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-16 lg:px-24 xl:px-32 ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
