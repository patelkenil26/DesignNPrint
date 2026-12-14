import React from 'react';
import Link from 'next/link';
import { getButtonClasses, type ButtonSize, type ButtonVariant } from '@/components/shared/buttonStyles';

/** 'solid' is kept as an alias of 'primary' so existing usages keep working. */
type LinkButtonVariant = ButtonVariant | 'solid';

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: LinkButtonVariant;
  size?: ButtonSize;
  isExternal?: boolean;
  className?: string;
  tabIndex?: number;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

/** Shared pill button for internal links (next/link) and external links (new tab). Styles live in buttonStyles.ts. */
export default function LinkButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
  isExternal = false,
  className = '',
  tabIndex,
  onClick,
}: LinkButtonProps) {
  const classes = getButtonClasses({ variant: variant === 'solid' ? 'primary' : variant, size, className });

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} tabIndex={tabIndex} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} tabIndex={tabIndex} onClick={onClick}>
      {children}
    </Link>
  );
}
