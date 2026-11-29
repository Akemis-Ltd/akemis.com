export type ConsentState = 'accepted' | 'declined'

export const CONSENT_STORAGE_KEY = 'akemis_consent_v1'
export const CONSENT_CHANGE_EVENT = 'akemis:consent-change'
export const CONSENT_OPEN_EVENT = 'akemis:open-consent'

export function readConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (val === 'accepted' || val === 'declined') return val
    return null
  } catch {
    return null
  }
}

export function hasAnalyticsConsent(): boolean {
  return readConsent() === 'accepted'
}

/**
 * CNIL-aligned cookieless audience measurement:
 * Anonymous pageview counters (path + language + coarse referrer only,
 * zero cookies, zero sessionStorage UTM, zero personal identifiers) are
 * allowed under Legitimate Interest unless the visitor opts out ('declined').
 */
export function canTrackCookielessPageview(): boolean {
  return readConsent() !== 'declined'
}

export function saveConsent(state: ConsentState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state)
    if (state === 'declined') {
      window.sessionStorage.removeItem('akemis_utm_attribution_v1')
    }
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: state }))
}

export function openConsentPreferences(): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT))
}
