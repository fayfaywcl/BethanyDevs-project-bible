import { StyleSheet, Text, View } from 'react-native'
import type { Quest } from '../types/gamification'
import { colors } from '../theme'
import { QuestCard } from './QuestCard'
export function WeeklyChallenge({ quest, onClaim }: { quest: Quest; onClaim: (id: string) => void }) {
  return <View style={styles.wrap}><View style={styles.intro}><Text style={styles.symbol}>◷</Text><View style={styles.copy}><Text style={styles.title}>A steady rhythm</Text><Text style={styles.sub}>Study on five different days this week.</Text></View><Text style={styles.reward}>✦ 50 XP</Text></View><QuestCard quest={quest} onClaim={onClaim}/></View>
}
const styles = StyleSheet.create({ wrap: { padding: 11, backgroundColor: '#EAECE4', borderRadius: 12 }, intro: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 9 }, symbol: { color: '#7D8B72', fontSize: 21 }, copy: { flex: 1 }, title: { color: colors.forest, fontSize: 13, fontWeight: '700' }, sub: { color: '#7F8176', fontSize: 10, marginTop: 2 }, reward: { color: '#A1814E', fontSize: 10 } })
