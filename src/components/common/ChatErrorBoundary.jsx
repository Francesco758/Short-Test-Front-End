import React from 'react';

/**
 * Per-message error boundary.
 *
 * The conversation area renders untrusted, backend-generated content (markdown +
 * tool components). A single malformed message used to throw during render and,
 * with no boundary in place, unmount the entire message list — the "chat goes
 * blank" symptom. Wrapping each bubble means one bad message degrades to a small
 * inline fallback instead of blanking the whole chat.
 *
 * Resets automatically whenever the wrapped children change (e.g. new messages
 * arrive or the test is reopened), so it never stays stuck after the data heals.
 */
export default class ChatErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Keep a breadcrumb for debugging without crashing the UI.
    console.error('[ChatErrorBoundary] message render failed:', error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.children !== this.props.children) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="animate-fade-in w-full">
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
            {this.props.fallbackMessage || 'This response could not be displayed.'}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
