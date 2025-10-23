// no React import needed with the new JSX runtime
import * as SelectPrimitive from '@radix-ui/react-dropdown-menu'
import { cn } from '../../lib/utils'

// Lightweight select using dropdown menu primitives for consistent styling
export interface SimpleSelectOption {
  value: string
  label: string
}

interface SimpleSelectProps {
  value?: string
  onChange?: (value: string) => void
  options: SimpleSelectOption[]
  placeholder?: string
}

export function SimpleSelect({ value, onChange, options, placeholder }: SimpleSelectProps) {
  return (
    <SelectPrimitive.Root>
      <SelectPrimitive.Trigger asChild>
        <button className={cn('flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground')}
          aria-label="Select">
          <span className={cn(!value && 'text-muted-foreground')}>{options.find(o => o.value === value)?.label || placeholder || 'Select'}</span>
        </button>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Content className="z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md">
        <SelectPrimitive.Label className="sr-only">Select</SelectPrimitive.Label>
        {options.map((opt) => (
          <SelectPrimitive.Item key={opt.value} className="cursor-pointer px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground" onSelect={() => onChange?.(opt.value)}>
            {opt.label}
          </SelectPrimitive.Item>
        ))}
      </SelectPrimitive.Content>
    </SelectPrimitive.Root>
  )
}
