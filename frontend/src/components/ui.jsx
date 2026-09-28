export function SectionHeader({eyebrow, title, description, action}) {
  return <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>}
      <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">{description}</p>}
    </div>
    {action}
  </div>
}

export function Card({children, className=''}) {
  return <div className={`rounded-3xl border border-slate-200/80 bg-white p-5 shadow-card sm:p-6 ${className}`}>{children}</div>
}

export function MetricCard({label, value, sub, icon: Icon, tone='blue'}) {
  const tones = {
    blue: 'bg-blue-50 text-blue-700 ring-blue-100',
    cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    violet: 'bg-violet-50 text-violet-700 ring-violet-100',
  }
  return <Card className="relative overflow-hidden">
    <div className="flex items-start justify-between gap-3">
      <div><p className="text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{value}</p>{sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}</div>
      <div className={`grid h-11 w-11 place-items-center rounded-2xl ring-1 ${tones[tone]}`}><Icon size={20}/></div>
    </div>
  </Card>
}

export function Pill({children, tone='slate'}) {
  const tones = { slate:'bg-slate-100 text-slate-700', green:'bg-emerald-50 text-emerald-700', blue:'bg-blue-50 text-blue-700', amber:'bg-amber-50 text-amber-700', red:'bg-rose-50 text-rose-700' }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}>{children}</span>
}

export function Button({children, onClick, type='button', disabled=false, variant='primary', className=''}) {
  const variants = {
    primary:'bg-slate-950 text-white hover:bg-slate-800',
    blue:'bg-blue-600 text-white hover:bg-blue-700',
    soft:'bg-slate-100 text-slate-700 hover:bg-slate-200',
  }
  return <button type={type} onClick={onClick} disabled={disabled} className={`rounded-2xl px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}>{children}</button>
}

export function Input({label, value, onChange, type='number', min, max, step='1', placeholder}) {
  return <label className="block">
    <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</span>
    <input value={value} onChange={e=>onChange(e.target.value)} type={type} min={min} max={max} step={step} placeholder={placeholder} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold outline-none ring-0 transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"/>
  </label>
}

export function ErrorBox({message}) {
  return <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700">{message}</div>
}
