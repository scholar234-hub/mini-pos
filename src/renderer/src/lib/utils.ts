import { type ClassValue } from 'clsx'
import clsx from 'clsx'
// tailwind-merge removed; fallback to clsx only

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs)
}
