import { useEffect, useMemo, useState } from 'react'
import { initialAchievements, initialQuests, learningUnits } from '../data/learning'
import { addDailyCount, awardXp, freshStats, loadDemoStats, localDateKey, localWeekKey, recordStudyDay, saveDemoStats } from '../services/gamification'
import type { Achievement, ActivityKind, GamificationStats, Quest } from '../types/gamification'

export function useGamification() {
  const [stats, setStats] = useState<GamificationStats>(() => freshStats())
  const [ready, setReady] = useState(false)
  useEffect(() => { let live = true; loadDemoStats().then((data) => { if (live) { setStats(data); setReady(true) } }); return () => { live = false } }, [])
  const commit = (next: GamificationStats) => { setStats(next); void saveDemoStats(next) }
  const completedLessons = stats.completedLessons

  const completeLesson = (id: string, title: string) => {
    if (completedLessons.includes(id)) return false
    let next = addDailyCount({ ...stats, completedLessons: [...completedLessons, id] }, 'lessons')
    next = awardXp(next, title, 20, `lesson:${id}`)
    const unit = learningUnits.find((item) => item.lessons.some((lesson) => lesson.id === id))
    if (unit && unit.lessons.every((lesson) => next.completedLessons.includes(lesson.id))) {
      next.completedUnits = [...new Set([...next.completedUnits, unit.id])]
      next = awardXp(next, `${unit.title} complete`, 50, `unit:${unit.id}`)
    }
    commit(next)
    return true
  }

  const completeActivity = (kind: ActivityKind) => {
    const token = `${kind}:${new Date().toISOString().slice(0, 16)}`
    let next = stats
    if (kind === 'chapter') next = addDailyCount({ ...next, completedChapters: next.completedChapters + 1 }, 'chapters')
    if (kind === 'reflection') next = addDailyCount({ ...next, reflections: next.reflections + 1 }, 'reflections')
    if (kind !== 'reflection' && kind !== 'chapter') next = awardXp(next, kind === 'quiz' ? 'Quiz completed' : 'Reading session', kind === 'quiz' ? 10 : 10, token)
    else if (kind === 'chapter') next = awardXp(next, 'Bible chapter read', 10, token)
    else next = recordStudyDay(next)
    commit(next)
    return true
  }

  const quests = useMemo<Quest[]>(() => initialQuests.map((quest) => {
    const today = localDateKey()
    const todayCounts = stats.dailyCounts[today] ?? { lessons: 0, chapters: 0, reflections: 0 }
    const progress = quest.id === 'daily-lesson' ? Math.min(todayCounts.lessons, 1)
      : quest.id === 'daily-chapter' ? Math.min(todayCounts.chapters, 1)
        : quest.id === 'daily-reflection' ? Math.min(todayCounts.reflections, 1)
          : Math.min(stats.studyDates.filter((date) => {
            const current = new Date(`${today}T12:00:00`)
            const start = new Date(current)
            start.setDate(current.getDate() - ((current.getDay() + 6) % 7))
            return date >= localDateKey(start) && date <= today
          }).length, quest.target)
    const cycle = quest.period === 'daily' ? today : localWeekKey()
    const hasClaim = stats.claimedQuestIds.includes(`quest:${quest.id}:${cycle}`)
    return { ...quest, progress, claimed: hasClaim }
  }), [stats])

  const claimQuest = (id: string) => {
    const quest = quests.find((item) => item.id === id)
    if (!quest || quest.progress < quest.target || quest.claimed) return false
    const cycle = quest.period === 'daily' ? localDateKey() : localWeekKey()
    const rewardId = `quest:${quest.id}:${cycle}`
    const next = awardXp({ ...stats, claimedQuestIds: [...stats.claimedQuestIds, rewardId] }, quest.title, quest.reward, rewardId)
    commit(next); return true
  }

  const achievements = useMemo<Achievement[]>(() => initialAchievements.map((achievement) => {
    const progress = achievement.id === 'first' ? stats.completedLessons.length
      : achievement.id === 'explorer' ? stats.completedChapters
        : achievement.id === 'consistent' ? stats.longestStreak
          : achievement.id === 'scholar' ? stats.completedUnits.length
            : achievement.id === 'prayer' ? stats.reflections : stats.completedLessons.length
    return { ...achievement, progress: Math.min(progress, achievement.target), unlocked: progress >= achievement.target }
  }), [stats])

  return { stats, completedLessons, quests, achievements, recentRewards: stats.recentRewards, completeLesson, completeActivity, claimQuest, ready }
}
