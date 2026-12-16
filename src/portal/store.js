import { useSyncExternalStore } from 'react'

// This is a local-only preview store so the portal can be used end to end
// without a backend. Replace it with real server authentication, enrollment,
// and payment records before accepting live student data.
const STORAGE_KEY = 'yuvexa.student.v1'
const listeners = new Set()

const EMPTY_STATE = { accounts: [], session: null }

function normalizeEmail(email) {
  return String(email ?? '').trim().toLowerCase()
}

function normalizeState(value) {
  if (!value || !Array.isArray(value.accounts)) return EMPTY_STATE

  const accounts = value.accounts
    .filter((account) => account && typeof account.email === 'string')
    .map((account) => ({
      name: typeof account.name === 'string' ? account.name : 'Student',
      email: normalizeEmail(account.email),
      passwordHash: typeof account.passwordHash === 'string' ? account.passwordHash : '',
      joinedAt:
        typeof account.joinedAt === 'string' ? account.joinedAt : new Date().toISOString(),
      purchases: Array.isArray(account.purchases)
        ? account.purchases.filter((purchase) => purchase && typeof purchase.slug === 'string')
        : [],
      progress:
        account.progress && typeof account.progress === 'object' ? account.progress : {},
    }))

  const session = accounts.some((account) => account.email === value.session)
    ? normalizeEmail(value.session)
    : null

  return { accounts, session }
}

function loadState() {
  if (typeof window === 'undefined') return EMPTY_STATE

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? normalizeState(JSON.parse(raw)) : EMPTY_STATE
  } catch {
    return EMPTY_STATE
  }
}

let state = loadState()

function saveState() {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be blocked or full. The in-memory session still works.
  }
}

function emit() {
  listeners.forEach((listener) => listener())
}

function commit(nextState) {
  state = nextState
  saveState()
  emit()
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useStudentState() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}

export function useCurrentStudent() {
  const snapshot = useStudentState()
  return (
    snapshot.accounts.find((account) => account.email === snapshot.session) ?? null
  )
}

function getCurrentAccount() {
  return state.accounts.find((account) => account.email === state.session) ?? null
}

function updateCurrentAccount(updater) {
  const current = getCurrentAccount()
  if (!current) return null

  const next = updater(current)
  commit({
    ...state,
    accounts: state.accounts.map((account) =>
      account.email === current.email ? next : account,
    ),
  })
  return next
}

async function hashPassword(password) {
  const value = `yuvexa-student-preview:${password}`

  try {
    if (globalThis.crypto?.subtle) {
      const data = new TextEncoder().encode(value)
      const digest = await globalThis.crypto.subtle.digest('SHA-256', data)
      return Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('')
    }
  } catch {
    // Fall through to the deterministic local-only hash below.
  }

  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return `local-${(hash >>> 0).toString(16)}`
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function signUp({ name, email, password }) {
  const cleanName = String(name ?? '').trim().replace(/\s+/g, ' ')
  const cleanEmail = normalizeEmail(email)

  if (!cleanName) return { error: 'Tell us your name.' }
  if (!validEmail(cleanEmail)) return { error: 'Enter a valid email address.' }
  if (String(password ?? '').length < 8) {
    return { error: 'Use at least 8 characters for your password.' }
  }
  if (state.accounts.some((account) => account.email === cleanEmail)) {
    return { error: 'An account with this email already exists. Sign in instead.' }
  }

  const account = {
    name: cleanName,
    email: cleanEmail,
    passwordHash: await hashPassword(String(password)),
    joinedAt: new Date().toISOString(),
    purchases: [],
    progress: {},
  }

  commit({
    accounts: [...state.accounts, account],
    session: cleanEmail,
  })

  return { account }
}

export async function signIn({ email, password }) {
  const cleanEmail = normalizeEmail(email)
  const account = state.accounts.find((item) => item.email === cleanEmail)

  if (!account || !account.passwordHash) {
    return { error: 'Email or password is incorrect.' }
  }

  const passwordHash = await hashPassword(String(password))
  if (passwordHash !== account.passwordHash) {
    return { error: 'Email or password is incorrect.' }
  }

  commit({ ...state, session: cleanEmail })
  return { account }
}

export function signOut() {
  commit({ ...state, session: null })
}

export function purchaseCourse(slug, feeInr) {
  const current = getCurrentAccount()
  if (!current) return { error: 'Sign in to enroll in a course.' }

  const existing = current.purchases.find((purchase) => purchase.slug === slug)
  if (existing) return { purchase: existing, alreadyOwned: true }

  const purchase = {
    slug,
    feeInr: typeof feeInr === 'number' ? feeInr : null,
    purchasedAt: new Date().toISOString(),
    orderId: `YX-${Date.now().toString(36).toUpperCase()}`,
  }

  updateCurrentAccount((account) => ({
    ...account,
    purchases: [...account.purchases, purchase],
  }))

  return { purchase }
}

export function toggleModuleComplete(slug, moduleIndex) {
  return updateCurrentAccount((account) => {
    const current = account.progress[slug] ?? { completed: [] }
    const completed = new Set(
      Array.isArray(current.completed) ? current.completed : [],
    )

    if (completed.has(moduleIndex)) {
      completed.delete(moduleIndex)
    } else {
      completed.add(moduleIndex)
    }

    return {
      ...account,
      progress: {
        ...account.progress,
        [slug]: {
          ...current,
          completed: [...completed].sort((a, b) => a - b),
        },
      },
    }
  })
}
