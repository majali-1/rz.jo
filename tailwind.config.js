const v = n => `var(--${n})`
export default { darkMode: 'class', content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { colors: { bg: v('bg'), surface: v('surface'), surface2: v('surface-2'), line: v('border'), strong: v('border-strong'), tx: v('text'), sec: v('text-secondary'), muted: v('text-muted'), primary: v('primary'), onprimary: v('on-primary'), red: v('text-red'), link: v('link'), navy: '#002B5C', brand: '#E5282A' } } }, plugins: [] }
