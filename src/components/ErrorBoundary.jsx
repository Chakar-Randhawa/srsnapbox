'use client';
import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e) { console.error(e); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="rounded-lg border border-danger/30 bg-danger/10 p-6 text-sm text-danger">
        <p className="font-medium">This tool ran into an unexpected problem.</p>
        <p className="mt-1">Your file was not uploaded or changed. Reload the page and try again. If it keeps happening, please tell us which tool and browser you used from the contact page.</p>
        <button className="btn mt-4" onClick={() => this.setState({ failed: false })}>Try again</button>
      </div>
    );
  }
}
