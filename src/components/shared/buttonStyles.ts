/**
 * Single source of truth for every call-to-action button on the site.
 * Use <LinkButton> (links) or <Button> (actions) instead of hand-writing button classes.
 *
 * Colour rules (pick by SURFACE, not by taste):
 *  - primary       solid ink        — main action on a LIGHT surface
 *  - accent        solid yellow     — main action on a DARK surface (navbar, footer, dark sections)
 *  - whatsapp      solid green      — anything that opens WhatsApp / sends the quote
 *  - outline       ink outline      — secondary action on a LIGHT surface
 *  - outline-light white outline    — secondary action on a DARK surface
 *  - light         solid white      — action sitting on top of a photo or colour panel
 */
export type ButtonVariant = 'primary' | 'accent' | 'whatsapp' | 'outline' | 'outline-light' | 'light';
export type ButtonSize = 'sm' | 'md';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white hover:bg-ink-soft',
  accent: 'bg-brand-yellow text-ink hover:brightness-105',
  whatsapp: 'bg-whatsapp text-ink hover:brightness-105',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink',
  light: 'bg-white text-ink hover:bg-paper',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5',
  md: 'px-6 py-3.5',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide ' +
  'transition-[transform,background-color,border-color,color,box-shadow,filter] duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-95 ' +
  'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring';

interface ButtonClassOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function getButtonClasses({ variant = 'primary', size = 'md', className = '' }: ButtonClassOptions = {}): string {
  return `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`.trim();
}
