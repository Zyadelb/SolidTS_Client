import { createSignal, createEffect } from 'solid-js'

type Theme = 'light' | 'dark'

const systemPreference = (): Theme =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

const stored = localStorage.getItem('theme') as Theme | null
const [theme, setTheme] = createSignal<Theme>(stored ?? systemPreference())

createEffect(() => {
  const current = theme()
  if (current === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
  localStorage.setItem('theme', current)
})

export { theme, setTheme }