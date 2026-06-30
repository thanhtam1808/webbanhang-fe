import { cn } from '@/shared/lib/utils';

interface MaterialIconProps {
  /** Icon name from the Material Symbols set, e.g. "mail", "lock", "shopping_cart" */
  name: string;
  /** Use the filled variant of the icon (FILL 1) instead of outlined (FILL 0) */
  filled?: boolean;
  className?: string;
}

/**
 * Renders a Google Material Symbols icon. The font is loaded globally in
 * index.css. Used throughout the TechZone pages (Login, Register, Profile,
 * Product Detail, Homepage, Admin) to stay faithful to the original HTML
 * designs, which use Material Symbols rather than lucide-react.
 */
export const MaterialIcon = ({ name, filled = false, className }: MaterialIconProps) => (
  <span
    className={cn('material-symbols-outlined', className)}
    style={{ fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24` }}
    aria-hidden="true"
  >
    {name}
  </span>
);
