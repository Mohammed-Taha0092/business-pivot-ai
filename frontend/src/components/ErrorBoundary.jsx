import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Business Pivot AI UI error:', error)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50 px-6">
        <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-rose-600 text-xl font-black">!</div>
          <h1 className="mt-5 text-2xl font-black text-slate-950">Something went wrong</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">The interface hit an unexpected error. Reload the page to continue.</p>
          <button onClick={() => window.location.reload()} className="mt-5 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">Reload application</button>
        </div>
      </div>
    )
  }
}
