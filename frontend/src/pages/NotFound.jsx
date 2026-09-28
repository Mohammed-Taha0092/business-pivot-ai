import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound(){
  return <div className="grid min-h-[70vh] place-items-center">
    <div className="text-center">
      <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">404</p>
      <h1 className="mt-2 text-4xl font-black text-slate-950">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">The page you opened does not exist in this workspace.</p>
      <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"><ArrowLeft size={16}/> Back to dashboard</Link>
    </div>
  </div>
}
