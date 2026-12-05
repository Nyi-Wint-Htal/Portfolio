import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

export type ThemeMode = 'dark' | 'light' | 'system'
type Resolved = 'dark' | 'light'

const STORAGE_KEY = 'phoenix-theme'
/** Dark is the brand default. "System" follows the OS only when the visitor chooses it. */
const DEFAULT_MODE: ThemeMode = 'dark'

interface ThemeContextValue {
  mode: ThemeMode
  resolved: Resolved
  setMode: (mode: ThemeMode, origin?: { x: number; y: number }) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const systemQuery = () => window.matchMedia('(prefers-color-scheme: light)')
const resolve = (mode: ThemeMode): Resolved => (mode === 'system' ? (systemQuery().matches ? 'light' : 'dark') : mode)

function readStored(): ThemeMode {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'dark' || v === 'light' || v === 'system') return v
  } catch {
    /* storage blocked — fall back to default */
  }
  return DEFAULT_MODE
}

function apply(resolved: Resolved) {
  const root = document.documentElement
  root.dataset.theme = resolved
  root.style.colorScheme = resolved
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#101010' : '#ffffff')
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readStored)
  const [resolved, setResolved] = useState<Resolved>(() => resolve(readStored()))

  // Follow OS changes while in "system" mode.
  useEffect(() => {
    if (mode !== 'system') return
    const mq = systemQuery()
    const onChange = () => {
      const r = resolve('system')
      setResolved(r)
      apply(r)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [mode])

  const setMode = useCallback((next: ThemeMode, origin?: { x: number; y: number }) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    const nextResolved = resolve(next)
    const commit = () => {
      flushSync(() => {
        setModeState(next)
        setResolved(nextResolved)
      })
      apply(nextResolved)
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce || nextResolved === document.documentElement.dataset.theme) {
      commit()
      return
    }
    // Circular "ignite" reveal from the control that was pressed.
    const x = origin?.x ?? window.innerWidth - 40
    const y = origin?.y ?? 40
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    document.documentElement.dataset.vt = 'theme'
    const vt = document.startViewTransition(commit)
    vt.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 560, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      .catch(() => {})
    vt.finished.finally(() => delete document.documentElement.dataset.vt)
  }, [])

  const value = useMemo(() => ({ mode, resolved, setMode }), [mode, resolved, setMode])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
