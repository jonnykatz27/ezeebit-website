import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Props = { children: ReactNode; resetKey: string }
type State = { failed: boolean; key: string }

/**
 * Catches an error thrown while a page renders, so one broken page shows a
 * way back instead of a blank site. It clears itself when the visitor moves to
 * another route (resetKey is the pathname).
 */
export default class RouteErrorBoundary extends Component<Props, State> {
  state: State = { failed: false, key: this.props.resetKey }

  static getDerivedStateFromError(): Partial<State> {
    return { failed: true }
  }

  static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
    return props.resetKey !== state.key ? { failed: false, key: props.resetKey } : null
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Kept for the console: it is the only trace of what broke
    console.error('Page failed to render', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section className="section-padding bg-white pt-32">
        <div className="container-custom max-w-2xl text-center">
          <h1 className="section-title">Something went wrong on this page</h1>
          <p className="section-lead mb-8">Reload it and it should come back. If it does not, tell us and we will fix it.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button type="button" onClick={() => window.location.reload()} className="btn-primary">Reload this page</button>
            <Link to="/contact" className="btn-outline">Contact support</Link>
          </div>
        </div>
      </section>
    )
  }
}
