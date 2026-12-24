import assert from 'node:assert/strict'
import test from 'node:test'
import { validateEmail, validatePassword } from '../src/loginValidation.ts'

test('AC3: empty email and password are required', () => {
  assert.equal(validateEmail(''), 'Email is required.')
  assert.equal(validatePassword(''), 'Password is required.')
})

test('AC4: invalid email format is reported', () => {
  assert.equal(validateEmail('abc@'), 'Please enter a valid email address.')
})

test('AC5: email whitespace is trimmed before validation', () => {
  assert.equal(validateEmail(' user@example.com '), '')
  assert.equal(validateEmail('   '), 'Email is required.')
})

test('AC6: password length must be at least eight characters', () => {
  assert.equal(validatePassword('Abcdef1!'), '')
  assert.equal(validatePassword('Abc1!xy'), 'Password must be at least 8 characters.')
})

test('AC7: password composition identifies missing categories', () => {
  assert.match(validatePassword('abcdefgh1!'), /uppercase/i)
  assert.match(validatePassword('ABCDEFGH1!'), /lowercase/i)
  assert.match(validatePassword('Abcdefgh!'), /digit/i)
  assert.match(validatePassword('Abcdefg1'), /special character/i)
})
