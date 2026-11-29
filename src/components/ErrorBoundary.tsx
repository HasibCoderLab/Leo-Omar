import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-shell flex min-h-[70svh] flex-col justify-center py-24">
          <p className="label text-muted">Something went wrong</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.95] tracking-[-0.035em]">
            A page came <em className="text-accent">loose.</em>
          </h1>
          <p className="mt-6 max-w-md leading-[1.75] text-ink-soft">
            This section could not be displayed. Reloading should put things back in place.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="label mt-8 w-fit border-b border-accent py-3 text-accent transition-colors hover:text-ink"
          >
            Reload the page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
