import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatUSD(value: number, compact: boolean = false): string {
  if (compact && Math.abs(value) >= 1000) {
    const millions = value / 1000
    return `${value < 0 ? '-' : ''}$${Math.abs(millions).toFixed(2)}M`
  }
  const sign = value < 0 ? '-' : ''
  const absValue = Math.abs(value)
  if (absValue >= 1000) {
    return `${sign}$${(absValue / 1000).toFixed(2)}M`
  }
  return `${sign}$${absValue.toFixed(0)}k`
}

export function formatEUR(value: number, compact: boolean = false): string {
  if (compact && Math.abs(value) >= 1000) {
    return `${value < 0 ? '-' : ''}€${Math.abs(value / 1000).toFixed(2)}M`
  }
  const sign = value < 0 ? '-' : ''
  const absValue = Math.abs(value)
  return `${sign}€${absValue.toFixed(0)}k`
}

export function formatPercent(value: number, decimals: number = 1): string {
  return `${value >= 0 ? '+' : ''}${(value * 100).toFixed(decimals)}%`
}

export function formatMultiplier(value: number): string {
  return `${value.toFixed(1)}×`
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}
