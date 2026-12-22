import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../theme'
import { levelFor } from '../services/gamification'

export function XPDisplay({ xp, compact = false }: { xp: number; compact?: boolean }) {
  const level = levelFor(xp)
  return <View style={styles.row}><View style={styles.star}><Text style={styles.starText}>✦</Text></View><View><Text style={[styles.value, compact && styles.compact]}>{xp} XP</Text>{!compact && <Text style={styles.caption}>Level {level.level} · {level.inLevel} of {level.needed} XP to next level</Text>}</View></View>
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 9 }, star: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#F0E5CE', alignItems: 'center', justifyContent: 'center' }, starText: { color: '#A87D3F', fontSize: 19 }, value: { color: colors.forest, fontSize: 17, fontWeight: '700' }, compact: { fontSize: 13 }, caption: { color: colors.muted, fontSize: 10, marginTop: 2 } })
