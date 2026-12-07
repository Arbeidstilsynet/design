import { Slot } from "@radix-ui/react-slot";
import type { HTMLAttributes } from "react";
import type { DefaultProps } from "../../types";

export interface HeaderMenuRowProps
  extends DefaultProps<HTMLElement>, HTMLAttributes<HTMLElement> {
  padded?: boolean;
}

/**
 * Menu row that serves as a wrapper around a link in the header menu.
 * Supports an icon, badge and custom styling.
 */
export function HeaderMenuRow({
  className,
  padded,
  ...rest
}: Readonly<HeaderMenuRowProps>) {
  return (
    <Slot
      data-header="menu-row"
      data-padded={padded || undefined}
      className={className}
      {...rest}
    />
  );
}

export interface HeaderMenuIconProps
  extends DefaultProps<HTMLDivElement>, HTMLAttributes<HTMLDivElement> {}

export function HeaderMenuIcon({
  className,
  ...rest
}: Readonly<HeaderMenuIconProps>) {
  return <div data-header="menu-icon" className={className} {...rest} />;
}

export interface HeaderMenuBadgeProps
  extends DefaultProps<HTMLDivElement>, HTMLAttributes<HTMLDivElement> {
  color?: "info" | "warning" | "success" | "danger";
}

export function HeaderMenuBadge({
  className,
  color = "info",
  ...rest
}: Readonly<HeaderMenuBadgeProps>) {
  return (
    <div
      data-header="menu-badge"
      className={className}
      {...rest}
      data-color={color}
    />
  );
}
