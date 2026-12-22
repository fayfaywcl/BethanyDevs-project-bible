import { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../theme'
export function RewardCelebration({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => { const timer = setTimeout(onClose, 2800); return () => clearTimeout(timer) }, [onClose])
  return <View pointerEvents="none" style={styles.toast}><Text style={styles.star}>✦</Text><View style={styles.copy}><Text style={styles.label}>A MOMENT TO CELEBRATE</Text><Text style={styles.message}>{message}</Text></View></View>
}
const styles = StyleSheet.create({ toast: { position: 'absolute', left: 16, right: 16, bottom: 75, padding: 14, borderRadius: 11, backgroundColor: colors.forest, flexDirection: 'row', alignItems: 'center', gap: 10, elevation: 7, shadowColor: '#20251D', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }, star: { color: '#D9C28E', fontSize: 23 }, copy: { flex: 1 }, label: { color: '#B5BCAE', fontSize: 8, letterSpacing: 1, fontWeight: '700' }, message: { color: '#F7F4ED', fontSize: 13, fontWeight: '700', marginTop: 3 } })
