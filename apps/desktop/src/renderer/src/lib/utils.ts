import { type ClassValue } from 'clsx'
import clsx from 'clsx'
// tailwind-merge removed; fallback to clsx only

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
