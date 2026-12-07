import {
  ExclamationmarkTriangleFillIcon,
  XMarkIcon,
} from "@navikt/aksel-icons";
import { clsx } from "clsx/lite";
import { useState, type HTMLAttributes, type ReactNode } from "react";
import { Button } from "../../digdir";
import type { DefaultProps } from "../../types";

export interface EnvironmentBannerProps
  extends DefaultProps<HTMLElement>, HTMLAttributes<HTMLElement> {
  /**
   * Text identifying the environment, e.g. `"Testmiljø"` or `"Verifikasjon"`.
   */
  children: ReactNode;

  /**
   * Icon shown before the text. Pass `null` to hide it.
   * @default <ExclamationmarkTriangleFillIcon />
   */
  icon?: ReactNode;

  /**
   * Accessible label for the close button. Set to `false` to hide the close button.
   * @default "Lukk"
   */
  closeButton?: string | false;

  /**
   * Called when the close button is clicked. The banner hides itself.
   */
  onClose?: () => void;

  /**
   * Accessible name of the landmark.
   * @default "Miljøindikator"
   */
  "aria-label"?: string;
}

const defaultIcon = <ExclamationmarkTriangleFillIcon aria-hidden />;

/**
 * Banner placed at the top of the page, above `Header`, showing which
 * environment the application runs in. Uses the warning color by default.
 *
 * ## Usage
 *
 * ```tsx
 * <EnvironmentBanner>Testmiljø</EnvironmentBanner>
 * <Header>...</Header>
 * ```
 */
export function EnvironmentBanner({
  className,
  children,
  icon = defaultIcon,
  closeButton = "Lukk",
  onClose,
  "aria-label": ariaLabel = "Miljøindikator",
  "data-color": dataColor = "warning",
  ...rest
}: Readonly<EnvironmentBannerProps>) {
  const [closed, setClosed] = useState(false);

  if (closed) {
    return null;
  }

  return (
    <aside
      className={clsx("at-environment-banner", className)}
      aria-label={ariaLabel}
      data-color={dataColor}
      {...rest}
    >
      <span>
        {icon}
        {children}
      </span>
      {closeButton !== false && (
        <Button
          variant="primary"
          data-size="sm"
          icon
          aria-label={closeButton}
          onClick={() => {
            setClosed(true);
            onClose?.();
          }}
        >
          <XMarkIcon aria-hidden />
        </Button>
      )}
    </aside>
  );
}
