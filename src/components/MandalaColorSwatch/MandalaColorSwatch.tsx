import type { SVGAttributes } from "react";
import { MANDALA_COLORS, type MandalaColorId } from "../../mandalaColors";

export interface MandalaColorSwatchProps extends Omit<SVGAttributes<SVGSVGElement>, "color"> {
  /** Which colour choice to show. */
  color: MandalaColorId;
  /** Width and height in px. */
  size?: number;
}

// One fixed id: every swatch defines the identical clip, and no React hook is needed (a hook here
// would break pages where this package and the page load separate copies of React).
const CLIP = "pp-mandala-swatch-clip";

/**
 * A rounded square cut on the diagonal from top right to bottom left: the upper-left half is the
 * colour that changes (the mandala's tiles), the lower-right half is the background behind it.
 */
export function MandalaColorSwatch({ color, size = 48, ...props }: MandalaColorSwatchProps) {
  const c = MANDALA_COLORS.find((m) => m.id === color) ?? MANDALA_COLORS[0];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <defs>
        <clipPath id={CLIP}>
          <rect width="48" height="48" rx="9" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${CLIP})`}>
        <rect width="48" height="48" fill={c.canvas} />
        <path d="M0 0H48L0 48Z" fill={c.tile} />
      </g>
    </svg>
  );
}
