import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    // Log error to console in development
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary caught error]:', error, errorInfo)
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    if (this.props.onReset) {
      this.props.onReset()
    } else {
      window.location.reload()
    }
  }

  handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-[#F6F7F5] text-[#111827] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border border-[#E4E8E6] rounded-2xl p-6 sm:p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#111827] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#6B7280] mb-6">
              An unexpected error occurred while rendering this page. You can try refreshing the page or return to home.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#111827] hover:bg-[#15423B] text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Reload Page
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F6F7F5] hover:bg-[#EAEEEC] border border-[#E4E8E6] text-[#111827] font-medium text-sm transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </button>
            </div>

            {import.meta.env.DEV && this.state.error && (
              <details className="mt-5 text-left border-t border-[#E4E8E6] pt-4">
                <summary className="text-xs text-[#6B7280] cursor-pointer hover:text-[#111827] select-none">
                  Technical Details (Development Only)
                </summary>
                <pre className="mt-2 p-3 bg-[#F6F7F5] rounded-lg text-red-700 font-mono text-xs overflow-x-auto max-h-48 whitespace-pre-wrap">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
