import { StyleSheet } from 'react-native'

export const colors = {
  cream: '#F2F0E8', sage: '#536B4D', sageDark: '#40553B', sand: '#D9CDB8', forest: '#303A30',
  paper: '#FFFEFA', soft: '#F8F7F2', muted: '#85877C', line: '#E6E2D7', gold: '#C89B55', white: '#FFFFFF',
}

export const shared = StyleSheet.create({
  card: { backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line, borderRadius: 12, padding: 16 },
  eyebrow: { color: '#78816F', fontSize: 10, letterSpacing: 1.3, fontWeight: '700' },
  heading: { color: colors.forest, fontSize: 25, fontWeight: '600' },
  body: { color: '#77796F', fontSize: 13, lineHeight: 19 },
  button: { minHeight: 44, paddingHorizontal: 15, borderRadius: 9, backgroundColor: colors.sage, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: colors.white, fontSize: 13, fontWeight: '700' },
})
