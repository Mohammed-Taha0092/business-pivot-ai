import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Database,
  Gauge,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { getOverview } from '../services/api'
import { Card, MetricCard, SectionHeader, Pill, Button, ErrorBox } from '../components/ui'

const numberFmt = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const money = n => `₹${numberFmt.format(Math.round(n || 0))}`
const compactMoney = n => {
  const value = Number(n || 0)
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`
  return money(value)
}
const COLORS = ['#0ea5e9', '#6366f1', '#14b8a6']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-xl">
      <p className="text-xs font-bold text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-black text-slate-900">{numberFmt.format(payload[0].value)}</p>
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  const load = async () => {
    try {
      setLoading(true)
      setError('')
      const result = await getOverview()
      setData(result)
      setLastUpdated(new Date())
    } catch {
      setError('Could not connect to the FastAPI backend. Start the backend on port 8000 and refresh.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const riskTotal = useMemo(
    () => (data?.risk_distribution || []).reduce((sum, item) => sum + item.value, 0),
    [data],
  )

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <div className="h-28 animate-pulse rounded-3xl bg-slate-200/60" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-36 animate-pulse rounded-3xl bg-white" />)}
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      </div>
    )
  }

  if (error && !data) {
    return <><SectionHeader eyebrow="Business Pivot AI" title="Intelligent Business Transformation" /><ErrorBox message={error} /></>
  }

  return (
    <div className="fade-up space-y-6">
      <SectionHeader
        eyebrow="Executive dashboard"
        title="See the business before you pivot"
        description="Live analytics from the current business dataset, connected directly to the AI modules behind the platform."
        action={(
          <div className="flex items-center gap-2">
            <Pill tone="green"><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" /> Models online</Pill>
            <Button variant="soft" onClick={load} disabled={loading} className="px-3 py-2">
              <span className="flex items-center gap-2"><RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh</span>
            </Button>
          </div>
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Records analyzed" value={numberFmt.format(data.customers)} sub="current business dataset" icon={Database} tone="blue" />
        <MetricCard label="Total revenue" value={compactMoney(data.total_revenue)} sub="all records combined" icon={TrendingUp} tone="emerald" />
        <MetricCard label="Avg. retention" value={`${data.average_retention.toFixed(1)}%`} sub="customer retention" icon={ShieldCheck} tone="violet" />
        <MetricCard label="Model R²" value={`${(data.regression.r2 * 100).toFixed(1)}%`} sub="revenue prediction quality" icon={Sparkles} tone="cyan" />
      </div>

      {error && <ErrorBox message={error} />}

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Revenue by segment</p>
              <h3 className="mt-1 text-lg font-black">Where revenue is coming from</h3>
              <p className="mt-1 text-sm text-slate-500">Aggregated from the live dataset by business category.</p>
            </div>
            <Pill tone="blue">Total {compactMoney(data.total_revenue)}</Pill>
          </div>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.revenue_by_category} barSize={56} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 11 }} tickFormatter={compactMoney} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[12, 12, 4, 4]} fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Risk profile</p>
              <h3 className="mt-1 text-lg font-black">Business risk distribution</h3>
            </div>
            <Pill>{(data.classification_accuracy * 100).toFixed(0)}% test accuracy</Pill>
          </div>
          <div className="mt-5 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.risk_distribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={82} paddingAngle={3} stroke="none">
                  {data.risk_distribution.map((item, i) => <Cell key={item.name} fill={item.name === 'High' ? '#f43f5e' : item.name === 'Medium' ? '#f59e0b' : '#10b981'} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {data.risk_distribution.map(item => (
              <div key={item.name} className="rounded-2xl bg-slate-50 p-3 text-center">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{item.name}</p>
                <p className="mt-1 text-xl font-black text-slate-900">{item.value}</p>
                <p className="text-[11px] font-semibold text-slate-400">{riskTotal ? ((item.value / riskTotal) * 100).toFixed(0) : 0}%</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Card>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Customer intelligence</p>
              <h3 className="mt-1 text-lg font-black">Current customer segments</h3>
            </div>
            <Users size={20} className="text-slate-400" />
          </div>
          <div className="mt-4 space-y-3">
            {data.segment_distribution.map(segment => (
              <div key={segment.cluster} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-xs font-black text-blue-600 shadow-sm">{segment.cluster + 1}</span><p className="font-black text-slate-900">{segment.name}</p></div>
                    <p className="mt-2 text-xs font-medium text-slate-500">{segment.customers} customers · Avg. spend {compactMoney(segment.avg_monthly_spend)} · Avg. CLV {compactMoney(segment.avg_clv)}</p>
                  </div>
                  <Pill tone="blue">{segment.avg_purchase_frequency.toFixed(1)} purchases/mo</Pill>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Model health</p>
              <h3 className="mt-1 text-lg font-black">AI layer status</h3>
            </div>
            <Gauge size={21} className="text-blue-600" />
          </div>
          <div className="mt-4 space-y-3">
            <ModelRow icon={TrendingUp} name="Revenue Prediction" value={`${(data.regression.r2 * 100).toFixed(1)}% R²`} tone="emerald" />
            <ModelRow icon={ShieldCheck} name="Risk Classification" value={`${(data.classification_accuracy * 100).toFixed(1)}% accuracy`} tone="violet" />
            <ModelRow icon={Users} name="Customer Segmentation" value={`${data.segment_distribution.length} clusters`} tone="blue" />
            <ModelRow icon={Target} name="Optimization" value="Ready" tone="amber" />
            <ModelRow icon={BrainIcon} name="Reasoning Engine" value="Ready" tone="cyan" />
          </div>
          <div className="mt-5 rounded-2xl bg-slate-950 p-4 text-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-300"><Activity size={14} /> Live workspace</div>
            <p className="mt-2 text-sm leading-6 text-slate-300">Every module is connected to the same backend dataset, so predictions and insights remain consistent across the platform.</p>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ['Revenue Prediction', 'Estimate revenue from a new marketing budget.', '/prediction', TrendingUp, 'blue'],
          ['Customer Segmentation', 'Discover customer groups and their value profile.', '/segmentation', Users, 'violet'],
          ['Business Optimization', 'Search for a better budget allocation.', '/optimization', Target, 'emerald'],
        ].map(([title, text, path, Icon, tone]) => (
          <a href={path} key={path} className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
            <div className={`grid h-11 w-11 place-items-center rounded-2xl ${tone === 'violet' ? 'bg-violet-50 text-violet-700' : tone === 'emerald' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}><Icon size={21} /></div>
            <h3 className="mt-4 font-black">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
            <p className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600">Open module <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></p>
          </a>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <p>Business Pivot AI · AI Lab Mini Project</p>
        <p>{lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Live data'}</p>
      </div>
    </div>
  )
}

function BrainIcon(props) { return <Sparkles {...props} /> }

function ModelRow({ icon: Icon, name, value, tone }) {
  const classes = {
    emerald: 'bg-emerald-50 text-emerald-700',
    violet: 'bg-violet-50 text-violet-700',
    blue: 'bg-blue-50 text-blue-700',
    amber: 'bg-amber-50 text-amber-700',
    cyan: 'bg-cyan-50 text-cyan-700',
  }
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-100 p-3">
      <div className="flex items-center gap-3"><div className={`grid h-9 w-9 place-items-center rounded-xl ${classes[tone]}`}><Icon size={17} /></div><p className="text-sm font-bold text-slate-700">{name}</p></div>
      <Pill tone={tone === 'amber' ? 'amber' : tone === 'red' ? 'red' : 'green'}>{value}</Pill>
    </div>
  )
}
