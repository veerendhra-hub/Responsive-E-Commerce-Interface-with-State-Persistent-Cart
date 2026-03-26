import { Component } from 'react'
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-16">
          <ExclamationTriangleIcon className="h-14 w-14 text-amber-500" aria-hidden />
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            Something went wrong
          </h1>
          <p className="max-w-md text-center text-slate-600 dark:text-slate-400">
            {this.state.error?.message || 'An unexpected error occurred. Try refreshing the page.'}
          </p>
          <button
            type="button"
            className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
