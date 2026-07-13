import { Moon, Sun } from 'lucide-react'

export function ThemeToggle({ mode, onToggle }) {
  return (
    <button className="icon-button" type="button" onClick={onToggle} title="Toggle dark mode" aria-label="Toggle dark mode">
      {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
