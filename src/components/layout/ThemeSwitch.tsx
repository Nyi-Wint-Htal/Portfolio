import { Monitor, Moon, Sun } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useTheme, type ThemeMode } from '../../lib/theme'

const options: { mode: ThemeMode; label: string; Icon: typeof Moon }[] = [
  { mode: 'dark', label: 'Dark theme', Icon: Moon },
  { mode: 'light', label: 'Light theme', Icon: Sun },
  { mode: 'system', label: 'Match system theme', Icon: Monitor },
]

/** Three-way segmented control. Arrow keys move between options (radio-group pattern). */
export function ThemeSwitch({ className = '' }: { className?: string }) {
  const { mode, setMode } = useTheme()

  const choose = (next: ThemeMode, e?: MouseEvent<HTMLButtonElement>) => {
    const rect = e?.currentTarget.getBoundingClientRect()
    setMode(next, rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    const i = options.findIndex((o) => o.mode === mode)
    const dir = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1
    const next = options[(i + dir + options.length) % options.length]
    choose(next.mode)
    const btn = e.currentTarget.querySelector<HTMLButtonElement>(`[data-mode="${next.mode}"]`)
    btn?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      onKeyDown={onKeyDown}
      className={`relative inline-flex items-center rounded-[2px] border border-line-2 p-0.5 ${className}`}
    >
      {options.map(({ mode: m, label, Icon }) => {
        const active = m === mode
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            data-mode={m}
            tabIndex={active ? 0 : -1}
            onClick={(e) => choose(m, e)}
            className={`grid h-8 w-8 place-items-center rounded-[1px] transition-colors duration-300 ${
              active ? 'bg-fg text-bg' : 'text-fg-3 hover:text-fg'
            }`}
          >
            <Icon size={14} strokeWidth={2} aria-hidden />
          </button>
        )
      })}
    </div>
  )
}
