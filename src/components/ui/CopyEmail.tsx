import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

/** Copies an address to the clipboard and announces it politely to screen readers. */
export function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Clipboard can be blocked (insecure context, permissions) — fall back to mail client.
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button type="button" onClick={copy} className={`btn btn-ghost ${className}`}>
      {copied ? <Check size={15} aria-hidden className="text-accent-ink" /> : <Copy size={15} aria-hidden />}
      <span>{copied ? 'Copied' : 'Copy email'}</span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </button>
  )
}
