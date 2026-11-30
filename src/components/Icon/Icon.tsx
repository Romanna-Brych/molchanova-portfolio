import type { SVGProps } from "react";
import sprite from "../../assets/icons/sprite.svg?url";
import styles from "./Icon.module.css";

export type IconName =
  | "menu"
  | "close"
  | "arrow-up-right"
  | "attachment"
  | "arrow-up"
  | "linkedin"
  | "behance"
  | "telegram"
  | "loader";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number | string;
}

export default function Icon({
  name,
  size = 32,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      {...props}
      className={[styles.icon, className].filter(Boolean).join(" ")}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`${sprite}#icon-${name}`} />
    </svg>
  );
}
