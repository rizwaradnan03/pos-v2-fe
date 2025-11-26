import ErrorBoundary from "@/pages/error/boundary"
import { Component, ReactNode } from "react"

class ErrorBoundaryProvider extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("React error caught:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorBoundary />
    }
    return this.props.children
  }
}

export default ErrorBoundaryProvider
