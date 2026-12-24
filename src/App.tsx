import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { validateEmail, validatePassword } from './loginValidation'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    if (!showToast) return

    const timeoutId = window.setTimeout(() => setShowToast(false), 3000)
    return () => window.clearTimeout(timeoutId)
  }, [showToast])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextEmailError = validateEmail(email)
    const nextPasswordError = validatePassword(password)

    setEmailError(nextEmailError)
    setPasswordError(nextPasswordError)

    if (nextEmailError || nextPasswordError) {
      setShowToast(false)
      return
    }

    setShowToast(true)
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <h1>Login</h1>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? 'email-error' : undefined}
            onChange={(event) => {
              setEmail(event.target.value)
              setEmailError('')
              setShowToast(false)
            }}
          />
          {emailError && (
            <p className="field-error" id="email-error" role="alert">
              {emailError}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? 'password-error' : undefined}
            onChange={(event) => {
              setPassword(event.target.value)
              setPasswordError('')
              setShowToast(false)
            }}
          />
          {passwordError && (
            <p className="field-error" id="password-error" role="alert">
              {passwordError}
            </p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>

      {showToast && (
        <div className="toast" role="status">
          Login successful!
        </div>
      )}
    </main>
  )
}

export default App
