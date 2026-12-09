import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-terminal font-mono flex items-center justify-center p-6 text-center">
          <div className="border border-terminal p-6 max-w-md">
            <h1 className="text-lg font-bold mb-2">npm ERR! EEXIST runtime panic</h1>
            <p className="text-sm mb-4">Something broke inside your local browser session.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-terminal px-4 py-2 text-sm text-terminal hover:bg-terminal hover:text-black cursor-pointer"
            >
              npm cache clean --force
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
