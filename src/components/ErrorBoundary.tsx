import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  render() {
    if (this.state.hasError) {
      let friendly = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendly = `Database access notice: ${parsed.error}`;
        }
      } catch {
        // Not JSON error string
      }

      return (
        <div className="mx-auto my-12 max-w-2xl border border-[#E5DDD0] bg-white p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7F1D1D]">
            Notice
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917]">
            Unable to complete this action
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{friendly}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="mt-6 min-h-[44px] bg-[#7F1D1D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] hover:bg-[#991B1B]"
          >
            Return to Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
