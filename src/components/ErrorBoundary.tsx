import { Component, type ErrorInfo, type ReactNode } from 'react';
import { MessageCircle, RefreshCw } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-[100svh] bg-[#080808] text-[#F5F2EC] flex items-center justify-center px-6 py-16">
        <div className="max-w-xl w-full border border-[#242424] bg-[#151515] p-8 sm:p-10 space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#E63946]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
              UNEXPECTED ERROR
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95]">
            SOMETHING WENT <span className="text-[#E63946]">OFFSTAGE.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
            The page hit an unexpected issue. Please reload to continue, or reach us directly on
            WhatsApp or email.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Reload Page
            </button>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#242424] hover:border-[#E63946] bg-[#080808] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#E63946]" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    );
  }
}
