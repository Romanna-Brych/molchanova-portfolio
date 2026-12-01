import type { ComponentPropsWithoutRef } from "react";
import styles from "./CtaLink.module.css";

type CtaLinkProps = ComponentPropsWithoutRef<"a">;

export default function CtaLink({
  className,
  children,
  ...props
}: CtaLinkProps) {
  return (
    <a
      {...props}
      className={[styles.cta, className].filter(Boolean).join(" ")}
    >
      {children}
    </a>
  );
}
