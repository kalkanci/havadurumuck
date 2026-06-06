import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in ErrorBoundary:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-[1000] bg-black flex items-center justify-center p-6 text-white text-center">
          <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl max-w-sm w-full shadow-2xl flex flex-col items-center">
            <div className="bg-red-500/20 p-4 rounded-full mb-6">
               <AlertTriangle className="text-red-400" size={48} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Oops! Bir Şeyler Ters Gitti</h2>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
              Uygulama beklenmeyen bir hatayla karşılaştı. Lütfen sayfayı yenilemeyi deneyin.
            </p>
            {this.state.error && (
              <div className="bg-black/50 p-3 rounded-lg w-full mb-6 text-left overflow-x-auto">
                 <code className="text-xs text-red-300 font-mono">
                    {this.state.error.message}
                 </code>
              </div>
            )}
            <button
              onClick={this.handleReload}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-medium transition-colors w-full justify-center"
            >
              <RefreshCw size={18} />
              Sayfayı Yenile
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
