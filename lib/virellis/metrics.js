export const events = ['visit', 'checklist', 'enquiry']
export const channels = ['linkedin', 'google', 'email', 'referral', 'other']
export const categories = ['home', 'small-business', 'contact', 'insights', 'services', 'other']
export const preferenceKey = 'virellis-analytics-v1'
const sourceKey = 'virellis-channel'

export function chooseAnalytics(allowed) {
  try {
    localStorage.setItem(preferenceKey, allowed ? 'yes' : 'no')
    if (!allowed) sessionStorage.removeItem(sourceKey)
  } catch { /* Storage disabled. Tracking stays off without a saved opt-in. */ }
}

export function countEvent(event) {
  try {
    if (localStorage.getItem(preferenceKey) !== 'yes') return
    const source = new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
    if (source) sessionStorage.setItem(sourceKey, channels.includes(source) ? source : 'other')
    const channel = sessionStorage.getItem(sourceKey) || 'other'
    const section = location.pathname.split('/')[1] || 'home'
    const category = categories.includes(section) ? section : 'other'
    const query = new URLSearchParams({ event, channel, category })
    fetch('/api/metrics?' + query, {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
    }).catch(() => {})
  } catch { /* Optional metrics must never interrupt a visit or enquiry. */ }
}
