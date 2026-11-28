import React from 'react';
import { getButtonClasses, type ButtonSize, type ButtonVariant } from '@/components/shared/buttonStyles';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/** Shared pill <button> for actions (not navigation). Same look as <LinkButton>; styles live in buttonStyles.ts. */
export default function Button({ variant = 'primary', size = 'md', className = '', type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={getButtonClasses({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
