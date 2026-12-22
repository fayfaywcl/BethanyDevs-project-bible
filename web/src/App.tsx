import { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, StatusBar, View } from 'react-native'
import { AppShell } from './components/AppShell'
import { LearningPathMap } from './components/LearningPathMap'
import { RewardsPage } from './components/RewardsPage'
import { RewardCelebration } from './components/RewardCelebration'
import { useGamification } from './hooks/useGamification'
import { learningUnits } from './data/learning'
import { supabase } from './lib/supabase'
import type { LearningPath } from './types/gamification'

type Page = 'learn' | 'rewards'

export default function App() {
  const [page, setPage] = useState<Page>('learn')
  const [paths, setPaths] = useState<LearningPath[]>([])
  const [backendStatus, setBackendStatus] = useState<'loading' | 'connected' | 'offline'>('loading')
  const [celebration, setCelebration] = useState<string | null>(null)
  const gamification = useGamification()

  useEffect(() => {
    let active = true
    async function loadPaths() {
      if (!supabase) { setBackendStatus('offline'); return }
      try {
        const { data, error } = await supabase.from('learning_paths').select('*').order('display_order')
        if (error) throw error
        if (active) {
          setPaths((data ?? []) as LearningPath[])
          setBackendStatus('connected')
        }
      } catch {
        if (active) setBackendStatus('offline')
      }
    }
    loadPaths()
    return () => { active = false }
  }, [])

  const hasRemotePaths = paths.length > 0
  const units = useMemo(() => learningUnits.map((unit, index) => ({
    ...unit,
    title: hasRemotePaths && paths[index] ? paths[index].title : unit.title,
    description: hasRemotePaths && paths[index] ? paths[index].description ?? unit.description : unit.description,
  })), [hasRemotePaths, paths])

  const completeLesson = (id: string, title: string) => {
    if (gamification.completeLesson(id, title)) setCelebration('Lesson complete · +20 XP')
  }

  return (
    <>
    <StatusBar barStyle="dark-content" />
    <AppShell page={page} onNavigate={setPage} stats={gamification.stats}>
      {!gamification.ready ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 36 }}><ActivityIndicator color="#536B4D" /></View> : page === 'learn' ? (
        <LearningPathMap units={units} completed={gamification.completedLessons} onComplete={completeLesson} />
      ) : (
        <RewardsPage
          stats={gamification.stats}
          achievements={gamification.achievements}
          quests={gamification.quests}
          recentRewards={gamification.recentRewards}
          onClaim={(id) => { if (gamification.claimQuest(id)) setCelebration('Quest complete · +15 XP') }}
          onActivity={(kind) => {
            if (!gamification.completeActivity(kind)) return
            const message = kind === 'chapter' ? 'Bible chapter read · +10 XP' : kind === 'reflection' ? 'Prayer reflection noted' : kind === 'reading' ? 'Reading session complete · +10 XP' : 'Quiz complete · +10 XP'
            setCelebration(message)
          }}
          backendStatus={backendStatus}
        />
      )}
      {celebration && <RewardCelebration message={celebration} onClose={() => setCelebration(null)} />}
    </AppShell>
    </>
  )
}
