import type { TechIconSource } from '../../data/portfolio';

interface TechIconProps {
  icon: TechIconSource;
  color?: string;
  size?: number;
  className?: string;
}

/** Relative luminance of a hex colour (0 = black, 1 = white). */
function luminance(hex: string) {
  const value = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const channel = parseInt(value.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Brand colours that would vanish on the dark background are lightened. */
function readableColor(hex: string) {
  return luminance(hex) < 0.06 ? '#E2E8F0' : hex;
}

export function TechIcon({ icon, color, size = 22, className }: TechIconProps) {
  if ('path' in icon) {
    const fill = color ?? readableColor(`#${icon.hex}`);
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={fill}
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const Icon = icon;
  return <Icon size={size} color={color ?? '#93C5FD'} className={className} aria-hidden="true" strokeWidth={1.75} />;
}
