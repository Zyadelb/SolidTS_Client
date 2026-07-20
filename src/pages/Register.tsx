import { createSignal } from 'solid-js'
import { A, useNavigate } from '@solidjs/router'
import { useAuth } from '../context/auth'
import styles from './Login.module.css'

export default function Register() {
  const { setUser } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = createSignal('')
  const [email, setEmail] = createSignal('')
  const [password, setPassword] = createSignal('')
  const [confirm, setConfirm] = createSignal('')
  const [error, setError] = createSignal('')
  const [loading, setLoading] = createSignal(false)

  const submit = async () => {
    if (!username().trim() || !email().trim()) {
        setError('Please fill in all fields')
        return
    }

    if (!password().trim()) {
        setError('Weak password')
        return
    }

    if (password() !== confirm()) {
        setError('Passwords do not match')
        return
    }

    setLoading(true)
    setError('')

    try {
      // TODO: replace with real API call
      // const response = await api.register(username(), email(), password())
      // setUser(response.user)
      navigate('/feed')
    } catch {
      setError('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div class={styles.page}>
      <div class={styles.card}>
        <h1 class={styles.title}>Create an account</h1>

        {error() && <p class={styles.error}>{error()}</p>}

        <div class={styles.field}>
          <label class={styles.label}>Username</label>
          <input
            class={styles.input}
            type="text"
            value={username()}
            onInput={(e) => setUsername(e.target.value)}
            placeholder="Choose a username"
          />
        </div>

        <div class={styles.field}>
          <label class={styles.label}>Email</label>
          <input
            class={styles.input}
            type="email"
            value={email()}
            onInput={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div class={styles.field}>
          <label class={styles.label}>Password</label>
          <input
            class={styles.input}
            type="password"
            value={password()}
            onInput={(e) => setPassword(e.target.value)}
            placeholder="Choose a password"
          />
        </div>

        <div class={styles.field}>
          <label class={styles.label}>Confirm password</label>
          <input
            class={styles.input}
            type="password"
            value={confirm()}
            onInput={(e) => setConfirm(e.target.value)}
            placeholder="Repeat your password"
          />
        </div>

        <button
          class={styles.submit}
          onClick={submit}
          disabled={loading()}
        >
          {loading() ? 'Creating account...' : 'Register'}
        </button>

        <p class={styles.footer}>
          Already have an account?{' '}
          <A href="/login" class={styles.link}>Log in</A>
        </p>
      </div>
    </div>
  )
}