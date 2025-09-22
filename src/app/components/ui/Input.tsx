import { forwardRef, type InputHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={twMerge(
      'h-10 w-full rounded-xl bg-white text-[color:var(--neutral)] placeholder-black/40 px-3 outline-none',
      'border border-[color:var(--neutral)]/20 focus:border-[color:var(--brand)] focus:ring-2 focus:ring-[color:var(--brand)]/30',
      className
    )}
    {...props}
  />
));
Input.displayName = 'Input';
