import AsyncStorage from '@react-native-async-storage/async-storage'
import type { ActivityKind, GamificationStats, RewardEvent } from '../types/gamification'

const STORAGE_KEY = 'rooted-gamification-demo-v1'
export const xpFor: Record<ActivityKind, number> = { lesson: 20, quiz: 10, reading: 10, reflection: 0, chapter: 0 }
export const freshStats = (): GamificationStats => ({ totalXp: 0, streak: 0, longestStreak: 0, lastStudyDate: null, studyDates: [], dailyCounts: {}, completedLessons: [], completedChapters: 0, reflections: 0, completedUnits: [], claimedQuestIds: [], rewardedActivityIds: [], recentRewards: [] })

export async function loadDemoStats(): Promise<GamificationStats> {
  try { const raw = await AsyncStorage.getItem(STORAGE_KEY); return raw ? { ...freshStats(), ...JSON.parse(raw) as GamificationStats } : freshStats() } catch { return freshStats() }
}

export async function saveDemoStats(stats: GamificationStats) {
  // Demo persistence only. Permanent rewards must be written via an authenticated Supabase RPC.
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
}

export function levelFor(xp: number) {
  const level = Math.floor(Math.sqrt(Math.max(0, xp) / 100)) + 1
  const currentFloor = (level - 1) ** 2 * 100
  const nextFloor = level ** 2 * 100
  return { level, currentFloor, nextFloor, inLevel: xp - currentFloor, needed: nextFloor - currentFloor, progress: Math.min(100, ((xp - currentFloor) / (nextFloor - currentFloor)) * 100) }
}

export function localDateKey(date = new Date(), timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date)
  const get = (kind: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === kind)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}`
}

export function localWeekKey(date = new Date()) {
  const localDate = localDateKey(date)
  const noon = new Date(`${localDate}T12:00:00`)
  noon.setDate(noon.getDate() - ((noon.getDay() + 6) % 7))
  return localDateKey(noon)
}

function applyStudyDay(stats: GamificationStats, date = localDateKey()) {
  const studyDates = [...new Set([...stats.studyDates, date])].sort()
  if (stats.lastStudyDate === date) return { ...stats, studyDates }
  const previous = stats.lastStudyDate ? new Date(`${stats.lastStudyDate}T12:00:00`) : null
  const today = new Date(`${date}T12:00:00`)
  const gap = previous ? Math.round((today.getTime() - previous.getTime()) / 86_400_000) : 0
  const streak = gap === 1 ? stats.streak + 1 : 1
  return { ...stats, studyDates, streak, longestStreak: Math.max(stats.longestStreak, streak), lastStudyDate: date }
}

export function addDailyCount(stats: GamificationStats, kind: 'lessons' | 'chapters' | 'reflections', date = localDateKey()) {
  const counts = stats.dailyCounts[date] ?? { lessons: 0, chapters: 0, reflections: 0 }
  return { ...stats, dailyCounts: { ...stats.dailyCounts, [date]: { ...counts, [kind]: counts[kind] + 1 } } }
}

export function recordStudyDay(stats: GamificationStats, date = localDateKey()) {
  return applyStudyDay(stats, date)
}

export function awardXp(stats: GamificationStats, title: string, xp: number, uniqueId: string, date = localDateKey()): GamificationStats {
  if (stats.rewardedActivityIds.includes(uniqueId)) return stats
  const event: RewardEvent = { id: uniqueId, title, detail: date, xp, date }
  return { ...applyStudyDay(stats, date), totalXp: stats.totalXp + xp, rewardedActivityIds: [...stats.rewardedActivityIds, uniqueId], recentRewards: [event, ...stats.recentRewards].slice(0, 12) }
}
