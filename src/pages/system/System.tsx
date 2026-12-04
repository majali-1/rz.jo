import { Link } from 'react-router-dom'
import { AlertTriangle, FileQuestion } from 'lucide-react'
import { Btn, useT } from '../../components/ui'
function Sys({ icon, title, line }: { icon: JSX.Element; title: string; line: string }) {
  const t = useT()
  return <div className="mx-auto mt-16 max-w-md space-y-3 rounded-lg border border-line bg-surface p-8 text-center"><div className="flex justify-center text-red">{icon}</div><h1 className="text-xl font-bold">{t(title)}</h1><p className="text-sm text-sec">{t(line)}</p><Link to="/"><Btn v="primary">Go to home</Btn></Link></div>
}
export const Forbidden = () => <Sys icon={<AlertTriangle size={32} />} title="Access Denied" line="You do not have access to this page" />
export const NotFound = () => <Sys icon={<FileQuestion size={32} />} title="Page Not Found" line="The page you are looking for does not exist" />
