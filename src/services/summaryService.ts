import { summaryDataDemo } from '@/data/summaryData.demo'
import type { SummaryGroup } from '@/data/summaryData'

const USE_DEMO = import.meta.env.VITE_USE_DEMO === 'true'
const API_URL = import.meta.env.VITE_API_URL
const USERNAME = import.meta.env.VITE_API_USERNAME
const PASSWORD = import.meta.env.VITE_API_PASSWORD

function makeAuthHeader(): HeadersInit {
  const token = btoa(`${USERNAME}:${PASSWORD}`)
  return { Authorization: `Basic ${token}`, 'Content-Type': 'application/json' }
}

export async function fetchSummaryData(): Promise<SummaryGroup[]> {
  if (USE_DEMO || !API_URL) return summaryDataDemo

  try {
    const res = await fetch(`${API_URL}/api/summary`, { headers: makeAuthHeader() })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch {
    return summaryDataDemo
  }
}
