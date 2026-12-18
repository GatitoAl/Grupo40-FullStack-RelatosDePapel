import { mockUser } from '@/mocks/account.js'

const ACCOUNTS_KEY = 'relatos-de-papel-accounts'
const PASSWORD_RESET_KEY = 'relatos-de-papel-password-reset'
const PASSWORD_ITERATIONS = 120_000
const TERMS_VERSION = 'demo-v1'
const DEMO_PASSWORD = 'relatos40'
const encoder = new TextEncoder()
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

function readAccounts() {
  const storedAccounts = window.localStorage.getItem(ACCOUNTS_KEY)
  if (!storedAccounts) return []

  const accounts = JSON.parse(storedAccounts)
  if (!Array.isArray(accounts)) throw new Error('Invalid local demo account data')
  return accounts
}

function writeAccounts(accounts) {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

function randomHex(byteLength) {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('Secure random values are unavailable in this browser')
  }

  return Array.from(globalThis.crypto.getRandomValues(new Uint8Array(byteLength)))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Secure password hashing is unavailable in this browser')
  }

  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const digest = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: encoder.encode(salt),
      iterations: PASSWORD_ITERATIONS,
      hash: 'SHA-256',
    },
    key,
    256,
  )

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function publicUser(account) {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    memberSince: account.memberSince,
    favoriteGenre: account.favoriteGenre,
  }
}

export async function authenticateAccount(email, password) {
  const normalizedEmail = normalizeEmail(email)
  if (!EMAIL_PATTERN.test(normalizedEmail) || typeof password !== 'string') return null

  const account = readAccounts().find((item) => normalizeEmail(item.email) === normalizedEmail)

  if (!account && normalizedEmail === normalizeEmail(mockUser.email) && password === DEMO_PASSWORD) {
    return mockUser
  }
  if (!account?.passwordSalt || !account.passwordHash) return null

  const passwordHash = await hashPassword(password, account.passwordSalt)
  return passwordHash === account.passwordHash ? publicUser(account) : null
}

export async function registerAccount({
  name,
  email,
  password,
  termsAccepted,
  privacyAcknowledged,
  guardianDeclaration,
  marketingConsent,
}) {
  const normalizedEmail = normalizeEmail(email)
  if (
    typeof name !== 'string'
    || !name.trim()
    || name.trim().length > 100
    || !EMAIL_PATTERN.test(normalizedEmail)
    || typeof password !== 'string'
    || password.length < 8
  ) {
    return { success: false, reason: 'invalidDetails' }
  }

  const accounts = readAccounts()

  if (normalizedEmail === normalizeEmail(mockUser.email)
    || accounts.some((account) => normalizeEmail(account.email) === normalizedEmail)) {
    return { success: false, reason: 'emailExists' }
  }
  if (!termsAccepted || !privacyAcknowledged || !guardianDeclaration) {
    return { success: false, reason: 'consentRequired' }
  }

  const now = new Date()
  const timestamp = now.toISOString()
  const account = {
    id: `reader-${randomHex(12)}`,
    name: name.trim(),
    email: normalizedEmail,
    memberSince: timestamp.slice(0, 10),
    favoriteGenre: {
      es: 'Narrativa contemporánea',
      en: 'Contemporary fiction',
    },
    passwordSalt: randomHex(16),
    passwordHash: '',
    consents: {
      termsAcceptedAt: timestamp,
      termsVersion: TERMS_VERSION,
      privacyNoticeAcknowledgedAt: timestamp,
      guardianDeclarationAt: timestamp,
      marketingConsent: Boolean(marketingConsent),
      marketingConsentAt: marketingConsent ? timestamp : null,
    },
  }
  account.passwordHash = await hashPassword(password, account.passwordSalt)
  writeAccounts([...accounts, account])

  return { success: true, user: publicUser(account) }
}

export function requestDemoPasswordReset(email) {
  const normalizedEmail = normalizeEmail(email)
  const accountExists = readAccounts()
    .some((account) => normalizeEmail(account.email) === normalizedEmail)
  const isDemoAccount = normalizedEmail === normalizeEmail(mockUser.email)
  const resetToken = accountExists || isDemoAccount ? randomHex(32) : null

  if (resetToken) {
    window.sessionStorage.setItem(PASSWORD_RESET_KEY, JSON.stringify({
      token: resetToken,
      email: normalizedEmail,
      expiresAt: Date.now() + 15 * 60 * 1000,
    }))
  }

  return { success: true, resetToken }
}

export async function resetDemoPassword(token, password) {
  if (typeof token !== 'string' || typeof password !== 'string' || password.length < 8) {
    return { success: false, reason: 'invalidPassword' }
  }

  const pendingResetJson = window.sessionStorage.getItem(PASSWORD_RESET_KEY)
  if (!pendingResetJson) return { success: false }

  const pendingReset = JSON.parse(pendingResetJson)
  if (pendingReset.token !== token || pendingReset.expiresAt <= Date.now()) {
    window.sessionStorage.removeItem(PASSWORD_RESET_KEY)
    return { success: false }
  }

  const accounts = readAccounts()
  const accountIndex = accounts.findIndex(
    (account) => normalizeEmail(account.email) === pendingReset.email,
  )
  const isDemoAccount = pendingReset.email === normalizeEmail(mockUser.email)
  if (accountIndex < 0 && !isDemoAccount) {
    window.sessionStorage.removeItem(PASSWORD_RESET_KEY)
    return { success: false }
  }

  const previousAccount = accountIndex >= 0 ? accounts[accountIndex] : mockUser
  const updatedAccount = {
    ...previousAccount,
    passwordSalt: randomHex(16),
    passwordHash: '',
  }
  updatedAccount.passwordHash = await hashPassword(password, updatedAccount.passwordSalt)

  if (accountIndex >= 0) accounts[accountIndex] = updatedAccount
  else accounts.push(updatedAccount)
  writeAccounts(accounts)
  window.sessionStorage.removeItem(PASSWORD_RESET_KEY)

  return { success: true }
}
