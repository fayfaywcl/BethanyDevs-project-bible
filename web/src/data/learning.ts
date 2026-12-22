import type { Achievement, LearningUnit, Quest } from '../types/gamification'

export const learningUnits: LearningUnit[] = [
  { id: 'discover', level: 'LEVEL 01', title: 'Discover the Bible', description: 'Find your footing in Scripture and explore the story it tells.', lessons: [
    { id: 'welcome', title: 'The big story', subtitle: 'One story, many chapters', kind: 'lesson', duration: '6 min' },
    { id: 'creation', title: 'In the beginning', subtitle: 'Genesis 1–2', kind: 'lesson', duration: '8 min' },
    { id: 'covenant', title: 'A promise begins', subtitle: 'Meet Abraham', kind: 'lesson', duration: '7 min' },
    { id: 'milestone-discover', title: 'First milestone', subtitle: 'Reflect on what you have learned', kind: 'milestone', duration: '5 min' },
    { id: 'exodus', title: 'A people set free', subtitle: 'Exodus and the journey home', kind: 'lesson', duration: '9 min' },
  ] },
  { id: 'deepen', level: 'LEVEL 02', title: 'Deepen Your Faith', description: 'Explore the teachings of Jesus and put faith into practice.', lessons: [
    { id: 'jesus', title: 'Meeting Jesus', subtitle: 'The life at the heart of the story', kind: 'lesson', duration: '8 min' },
    { id: 'parable', title: 'Stories that open doors', subtitle: 'The parables of Jesus', kind: 'lesson', duration: '7 min' },
    { id: 'prayer', title: 'Learning to pray', subtitle: 'A quiet practice for everyday life', kind: 'lesson', duration: '6 min' },
    { id: 'milestone-deepen', title: 'A life of love', subtitle: 'Your unit reflection', kind: 'milestone', duration: '5 min' },
  ] },
]

export const initialAchievements: Achievement[] = [
  { id: 'first', title: 'First Steps', description: 'Complete your first lesson.', icon: '✦', progress: 0, target: 1, unlocked: false },
  { id: 'explorer', title: 'Scripture Explorer', description: 'Read 10 Bible chapters.', icon: '⌕', progress: 0, target: 10, unlocked: false },
  { id: 'consistent', title: 'Consistent Heart', description: 'Complete a 7-day study streak.', icon: '☀', progress: 0, target: 7, unlocked: false },
  { id: 'scholar', title: 'Bible Scholar', description: 'Complete a learning unit.', icon: '✧', progress: 0, target: 1, unlocked: false },
  { id: 'prayer', title: 'Prayer Habit', description: 'Complete 5 prayer reflections.', icon: '♡', progress: 0, target: 5, unlocked: false },
  { id: 'dedicated', title: 'Dedicated Learner', description: 'Complete 25 lessons.', icon: '❋', progress: 0, target: 25, unlocked: false },
]

export const initialQuests: Quest[] = [
  { id: 'daily-lesson', title: 'Make a little progress', description: 'Complete one lesson', icon: '◉', progress: 0, target: 1, reward: 15, claimed: false, period: 'daily' },
  { id: 'daily-chapter', title: 'Spend time in the Word', description: 'Read one Bible chapter', icon: '▤', progress: 0, target: 1, reward: 15, claimed: false, period: 'daily' },
  { id: 'daily-reflection', title: 'Pause and reflect', description: 'Write one reflection', icon: '✎', progress: 0, target: 1, reward: 15, claimed: false, period: 'daily' },
  { id: 'weekly-study', title: 'A steady rhythm', description: 'Study on 5 different days this week', icon: '◷', progress: 0, target: 5, reward: 50, claimed: false, period: 'weekly' },
]
