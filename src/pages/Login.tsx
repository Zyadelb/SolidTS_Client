import { createSignal } from 'solid-js'
import { A, useNavigate } from '@solidjs/router'
import { useAuth } from '../context/auth'
import styles from './Login.module.css'

export default function Login() {
  const { setUser } = useAuth()
  const navigate = useNavigate()

  const [identifier, setIdentifier] = createSignal('')
  const [password, setPassword] = createSignal('')
  const [error, setError] = createSignal('')
  const [loading, setLoading] = createSignal(false)

  const submit = async () => {
    if (!identifier().trim() || !password().trim()) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)
    setError('')

    try {
      // TODO: replace with real API call
      // const response = await api.login(identifier(), password())
      // setUser(response.user)
      navigate('/feed')
    } catch {
      setError('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div class={styles.page}>
      <div class={styles.card}>
        <h1 class={styles.title}>Welcome back</h1>

        {error() && <p class={styles.error}>{error()}</p>}

        <div class={styles.field}>
          <label class={styles.label}>Email or username</label>
          <input
            class={styles.input}
            type="text"
            value={identifier()}
            onInput={(e) => setIdentifier(e.target.value)}
            placeholder="Enter your email or username"
          />
        </div>

        <div class={styles.field}>
          <label class={styles.label}>Password</label>
          <input
            class={styles.input}
            type="password"
            value={password()}
            onInput={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <button
          class={styles.submit}
          onClick={submit}
          disabled={loading()}
        >
          {loading() ? 'Logging in...' : 'Log in'}
        </button>

        <p class={styles.footer}>
          Don't have an account?{' '}
          <A href="/register" class={styles.link}>Register</A>
        </p>
      </div>
    </div>
  )
}