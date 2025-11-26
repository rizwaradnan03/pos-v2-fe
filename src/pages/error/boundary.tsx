import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Home, RefreshCw, ArrowLeft } from "lucide-react"

interface ErrorPageProps {
  title?: string
  message?: string
  errorCode?: string | number
  showRetryButton?: boolean
  showHomeButton?: boolean
  showBackButton?: boolean
  onRetry?: () => void
  onGoHome?: () => void
  onGoBack?: () => void
}

const ErrorBoundary = ({
  title = "Terjadi Kesalahan",
  message = "Maaf, terjadi kesalahan yang tidak terduga. Silahkan coba k",
  errorCode = "500",
  showRetryButton = true,
  showHomeButton = true,
  showBackButton = true,
  onRetry,
  onGoHome,
  onGoBack,
}: ErrorPageProps) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry()
    } else {
      window.location.reload()
    }
  }

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome()
    } else {
      window.location.href = "/"
    }
  }

  const handleGoBack = () => {
    if (onGoBack) {
      onGoBack()
    } else {
      window.history.back()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl border-0 bg-white/95 backdrop-blur-sm">
        <CardContent className="p-8 text-center space-y-6">
          {/* Error Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-blue-600" />
            </div>
          </div>

          {/* Error Code */}
          <div className="space-y-2">
            <div className="text-6xl font-bold text-blue-600">{errorCode}</div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          </div>

          {/* Error Message */}
          <p className="text-gray-600 leading-relaxed">{message}</p>

          {/* Action Buttons */}
          <div className="space-y-3">
            {showRetryButton && (
              <Button onClick={handleRetry} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <RefreshCw className="w-4 h-4 mr-2" />
                Coba Lagi
              </Button>
            )}

            <div className="flex gap-3">
              {showBackButton && (
                <Button onClick={handleGoBack} variant="outline" className="flex-1 bg-transparent">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              )}

              {showHomeButton && (
                <Button onClick={handleGoHome} variant="outline" className="flex-1 bg-transparent">
                  <Home className="w-4 h-4 mr-2" />
                  Beranda
                </Button>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">Jika masalah terus berlanjut, silakan hubungi tim support kami.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ErrorBoundary
