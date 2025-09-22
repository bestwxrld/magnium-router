import { HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

type Variant = 'info' | 'success' | 'warning' | 'error';

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
}

const CLASSES: Record<Variant, string> = {
  info: 'bg-blue-50 text-blue-900 border-blue-200',
  success: 'bg-green-50 text-green-900 border-green-200',
  warning: 'bg-yellow-50 text-yellow-900 border-yellow-200',
  error: 'bg-red-50 text-red-900 border-red-200',
};

export function Alert({ className, variant = 'info', ...rest }: AlertProps) {
  const classes = CLASSES[variant];
  return (
    <div className={twMerge('rounded-xl border px-4 py-3 text-sm', classes, className)} {...rest} />
  );
}
