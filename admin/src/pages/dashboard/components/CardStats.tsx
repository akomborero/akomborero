import type { ReactNode } from 'react'

export function CardStats({ title, value, format, icon }: { title: string; value: number; format?: 'currency'; icon?: ReactNode }) {
  const display = format === 'currency' ? new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(value) : value
  return (
    <div className="card p-4">
      <div className="text-xs uppercase text-muted-foreground">{title}</div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-2xl font-semibold">{display}</div>
        {icon}
      </div>
    </div>
  )
}
