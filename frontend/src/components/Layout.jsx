import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Activity, Bot, BrainCircuit, ChevronRight, Database, GitBranch, Gauge, LayoutDashboard,
  Menu, ShieldCheck, Sparkles, Target, TrendingUp, Users, X
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { getHealth } from '../services/api'

const items = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/data', label: 'Data Analysis', icon: Database },
  { to: '/prediction', label: 'Revenue Prediction', icon: TrendingUp },
  { to: '/classification', label: 'Risk Classification', icon: ShieldCheck },
  { to: '/segmentation', label: 'Customer Segmentation', icon: Users },
  { to: '/optimization', label: 'Budget Optimization', icon: Target },
  { to: '/reasoning', label: 'Business Reasoning', icon: BrainCircuit },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const activeLabel = items.find(x => x.to === location.pathname)?.label || 'Dashboard'
  const [backendOnline, setBackendOnline] = useState(false)
  const [checking, setChecking] = useState(true)

  const checkHealth = async () => {
    try {
      setChecking(true)
      await getHealth()
      setBackendOnline(true)
    } catch {
      setBackendOnline(false)
    } finally {
      setChecking(false)
    }
  }

  useEffect(() => {
    checkHealth()
    const id = window.setInterval(checkHealth, 30000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="min-h-screen text-slate-900">
      <div className={`fixed inset-0 z-40 bg-slate-950/40 transition-opacity lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setOpen(false)} />
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-slate-950 text-white transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-full flex-col px-5 py-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-950/30">
                <Sparkles size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-cyan-300">BUSINESS PIVOT</p>
                <h1 className="text-lg font-black tracking-tight">AI</h1>
              </div>
            </div>
            <button className="rounded-xl p-2 text-slate-400 hover:bg-white/10 lg:hidden" onClick={() => setOpen(false)}><X size={20}/></button>
          </div>

          <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400"><Activity size={14}/> System</div>
            <div className="mt-3 flex items-center gap-2 text-sm font-medium"><span className={`h-2.5 w-2.5 rounded-full ${checking ? 'bg-amber-400' : backendOnline ? 'bg-emerald-400' : 'bg-rose-400'} ${backendOnline ? 'shadow-[0_0_0_4px_rgba(52,211,153,.12)]' : ''}`}/>{checking ? 'Checking API…' : backendOnline ? 'Backend online' : 'Backend offline'}</div>
            <p className="mt-1 text-xs text-slate-500">FastAPI + scikit-learn</p>
            {!backendOnline && !checking && <button onClick={checkHealth} className="mt-3 text-xs font-bold text-cyan-300 hover:text-cyan-200">Retry connection</button>}
          </div>

          <nav className="mt-7 space-y-1.5 overflow-y-auto pr-1">
            {items.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} end={to === '/'} className={({isActive}) => `group flex items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-medium transition ${isActive ? 'bg-white text-slate-950 shadow-lg shadow-black/10' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                <span className="flex items-center gap-3"><Icon size={18}/>{label}</span>
                <ChevronRight size={15} className="opacity-40 transition group-hover:translate-x-0.5"/>
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-300">AI Lab • Exp 10</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">A live mini-project combining prediction, classification, clustering, optimization, reasoning and AI assistance.</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button className="rounded-xl border border-slate-200 p-2 lg:hidden" onClick={() => setOpen(true)}><Menu size={20}/></button>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Workspace</p>
                <p className="mt-0.5 text-lg font-bold text-slate-900">{activeLabel}</p>
              </div>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <div className={`rounded-full border px-3 py-2 text-xs font-semibold ${backendOnline ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : checking ? 'border-amber-200 bg-amber-50 text-amber-700' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>{checking ? 'API checking' : backendOnline ? 'API online' : 'API offline'}</div>
              <div className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">ML Platform • v4.0</div>
              <a href="http://localhost:8000/docs" target="_blank" rel="noreferrer" className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800">API Docs</a>
            </div>
          </div>
        </header>

        <main className="page-grid min-h-[calc(100vh-81px)] px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
