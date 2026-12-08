import type { HTMLAttributes } from "react";
import type { DefaultProps } from "../../types";

export interface StepsStepDescriptionProps
  extends DefaultProps<HTMLElement>, HTMLAttributes<HTMLElement> {}

export function StepsStepDescription({
  className,
  ...rest
}: Readonly<StepsStepDescriptionProps>) {
  return <small data-steps="description" className={className} {...rest} />;
}
