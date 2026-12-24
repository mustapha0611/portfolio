import { computed, ref } from 'vue'

/**
 * Live NGN/USD exchange rate for dual-currency pricing.
 *
 * Free, key-less, CORS-enabled providers are tried in order. The latest rate
 * is cached in localStorage so converted prices render immediately on repeat
 * visits, while a fresh fetch keeps the displayed rate current.
 */
const CACHE_KEY = 'portfolio-usd-ngn-rate'
const FALLBACK_USD_TO_NGN = 1500

const providers = [
  {
    url: 'https://open.er-api.com/v6/latest/USD',
    pickRate: (data) => data?.rates?.NGN,
    pickUpdatedAt: (data) => data?.time_last_update_utc || '',
  },
  {
    url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json',
    pickRate: (data) => data?.usd?.ngn,
    pickUpdatedAt: (data) => data?.date || '',
  },
]

const ngnPerUsd = ref(FALLBACK_USD_TO_NGN)
const rateUpdatedAt = ref('')
const isLive = ref(false)
const isLoading = ref(false)

let started = false

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const rateFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
})

function readCache() {
  if (typeof window === 'undefined') return

  try {
    const cached = JSON.parse(window.localStorage.getItem(CACHE_KEY) || 'null')
    const cachedRate = Number(cached?.rate)

    if (Number.isFinite(cachedRate) && cachedRate > 0) {
      ngnPerUsd.value = cachedRate
      rateUpdatedAt.value = cached.updatedAt || ''
    }
  } catch (error) {
    // Ignore malformed or unavailable storage.
  }
}

function writeCache(rate) {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ rate, updatedAt: rateUpdatedAt.value }),
    )
  } catch (error) {
    // Storage can be unavailable in private or restricted contexts.
  }
}

async function fetchJson(url, timeoutMs = 8000) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) throw new Error(`Exchange rate request failed (${response.status})`)

    return await response.json()
  } finally {
    window.clearTimeout(timer)
  }
}

async function loadRate() {
  if (typeof window === 'undefined') return

  isLoading.value = true

  for (const provider of providers) {
    try {
      const data = await fetchJson(provider.url)
      const rate = Number(provider.pickRate(data))

      if (Number.isFinite(rate) && rate > 0) {
        ngnPerUsd.value = rate
        rateUpdatedAt.value = provider.pickUpdatedAt(data)
        isLive.value = true
        writeCache(rate)
        break
      }
    } catch (error) {
      // Try the next provider; cached or fallback rate stays in place.
    }
  }

  isLoading.value = false
}

function ensureRate() {
  if (started || typeof window === 'undefined') return
  started = true
  readCache()
  loadRate()
}

export function useExchangeRate() {
  ensureRate()

  const ngnToUsd = (amount) => Number(amount) / ngnPerUsd.value

  const formatUsd = (value) => usdFormatter.format(value)
  const formatRate = (value = ngnPerUsd.value) => rateFormatter.format(value)

  return {
    ngnPerUsd,
    rateUpdatedAt: computed(() => rateUpdatedAt.value),
    isLive: computed(() => isLive.value),
    isLoading: computed(() => isLoading.value),
    ngnToUsd,
    formatUsd,
    formatRate,
  }
}
