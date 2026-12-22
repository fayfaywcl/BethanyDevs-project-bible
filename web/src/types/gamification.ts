export type ActivityKind = 'lesson' | 'quiz' | 'reading' | 'reflection' | 'chapter'
export type LearningPath = { id: string | number; title: string; description: string | null; level: string | number | null }
export type Lesson = { id: string; title: string; subtitle: string; kind: 'lesson' | 'milestone'; duration: string }
export type LearningUnit = { id: string; level: string; title: string; description: string; lessons: Lesson[] }
export type Achievement = { id: string; title: string; description: string; icon: string; progress: number; target: number; unlocked: boolean }
export type Quest = { id: string; title: string; description: string; icon: string; progress: number; target: number; reward: number; claimed: boolean; period: 'daily' | 'weekly' }
export type RewardEvent = { id: string; title: string; detail: string; xp: number; date: string }
export type GamificationStats = { totalXp: number; streak: number; longestStreak: number; lastStudyDate: string | null; studyDates: string[]; dailyCounts: Record<string, { lessons: number; chapters: number; reflections: number }>; completedLessons: string[]; completedChapters: number; reflections: number; completedUnits: string[]; claimedQuestIds: string[]; rewardedActivityIds: string[]; recentRewards: RewardEvent[] }
