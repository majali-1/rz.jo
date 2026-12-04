export const locale = (l: string) => (l === 'ar' ? 'ar-JO-u-nu-arab' : 'en-US')
export const fmt = (l: string, n: number) => new Intl.NumberFormat(locale(l)).format(n)
export const fmtDate = (l: string, d: Date) => new Intl.DateTimeFormat(locale(l), { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d)
