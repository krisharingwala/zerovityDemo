export function validateEmail(value: string): string {
  const email = value.trim()

  if (!email) {
    return 'Email is required.'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailPattern.test(email) ? '' : 'Please enter a valid email address.'
}

export function validatePassword(value: string): string {
  if (!value) {
    return 'Password is required.'
  }

  if (value.length < 8) {
    return 'Password must be at least 8 characters.'
  }

  const missing: string[] = []
  if (!/[A-Z]/.test(value)) missing.push('an uppercase letter')
  if (!/[a-z]/.test(value)) missing.push('a lowercase letter')
  if (!/\d/.test(value)) missing.push('a digit')
  if (!/[^A-Za-z0-9\s]/.test(value)) missing.push('a special character')

  if (missing.length === 0) {
    return ''
  }

  return `Password must contain ${missing.join(', ')}.`
}
