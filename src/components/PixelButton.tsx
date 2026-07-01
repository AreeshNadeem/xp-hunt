import type { ButtonHTMLAttributes } from 'react';

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'blossom' | 'cloud' | 'lavender' | 'leaf' | 'marigold';
}

const TONE_STYLES: Record<string, string> = {
  blossom: 'bg-blossom text-ink hover:bg-blossom-deep hover:text-cloud',
  cloud: 'bg-cloud text-ink hover:bg-cloud-deep',
  lavender: 'bg-lavender text-ink hover:bg-lavender-deep hover:text-cloud',
  leaf: 'bg-leaf text-ink hover:bg-leaf-deep hover:text-cloud',
  marigold: 'bg-marigold text-ink hover:bg-marigold-deep hover:text-cloud',
};

export default function PixelButton({
  tone = 'blossom',
  className = '',
  children,
  ...rest
}: PixelButtonProps) {
  return (
    <button
      {...rest}
      className={`pixel-border font-pixel text-[10px] leading-relaxed px-5 py-3 transition-colors
        active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
        ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </button>
  );
}
