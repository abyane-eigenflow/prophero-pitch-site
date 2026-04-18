import * as SliderPrimitive from '@radix-ui/react-slider'
import { cn } from '@/lib/utils'

interface SliderProps {
  value: number[]
  onValueChange: (value: number[]) => void
  min: number
  max: number
  step?: number
  className?: string
  label?: string
  valueFormatter?: (v: number) => string
}

export function Slider({
  value,
  onValueChange,
  min,
  max,
  step = 1,
  className,
  label,
  valueFormatter,
}: SliderProps) {
  const formatted = valueFormatter ? valueFormatter(value[0]) : value[0].toString()

  return (
    <div className={cn('w-full space-y-2', className)}>
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-ink-300 font-medium">{label}</span>
          <span className="text-azzurro-300 numeral tabular-nums font-semibold">{formatted}</span>
        </div>
      )}
      <SliderPrimitive.Root
        value={value}
        onValueChange={onValueChange}
        min={min}
        max={max}
        step={step}
        className="relative flex w-full touch-none select-none items-center"
      >
        <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-ink-700">
          <SliderPrimitive.Range className="absolute h-full bg-gradient-to-r from-azzurro-600 to-azzurro-400" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border-2 border-ink-50 bg-azzurro-400 shadow-[0_0_8px_rgba(0,80,200,0.4)] transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-azzurro-400/40" />
      </SliderPrimitive.Root>
    </div>
  )
}
