import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 text-slate-100 font-sans">
          <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl max-w-md w-full border border-slate-700/50 shadow-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>

            <h1 className="text-2xl font-bold mb-3 text-white">
              Bir Şeyler Yanlış Gitti
            </h1>

            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
              Beklenmedik bir hata oluştu. Lütfen sayfayı yenilemeyi deneyin veya daha sonra tekrar dönün.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="w-full py-4 bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors group"
            >
              <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              Sayfayı Yenile
            </button>

            {this.state.error && process.env.NODE_ENV === 'development' && (
               <div className="mt-6 w-full text-left bg-slate-900/50 p-4 rounded-lg overflow-auto border border-slate-700/30">
                 <p className="text-xs text-red-400 font-mono break-words">
                   {this.state.error.toString()}
                 </p>
               </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children as ReactNode;
  }
}

export default ErrorBoundary;
