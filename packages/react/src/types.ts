import type { Color, SeverityColors, Size } from "@digdir/designsystemet-types";

export interface DefaultProps<TRef> {
  /**
   * Ref for the component. It is set on the root element as part of `...rest` props.
   */
  ref?: React.Ref<TRef>;

  /**
   * Changes size for descendant Designsystemet components. Select from predefined sizes.
   */
  "data-size"?: Size;
  /**
   * Changes color for descendant Designsystemet components.
   * Select from predefined colors and colors defined using theme.designsystemet.no.
   */
  // Same as Digdir's DefaultProps. Color and SeverityColors are `string` until
  // a theme's types augment them, which they don't in this package.
  // oxlint-disable-next-line typescript/no-duplicate-type-constituents
  "data-color"?: Color | SeverityColors | (string & {});
}

export type { Color, SeverityColors, Size };
