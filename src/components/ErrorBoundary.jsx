import React, { Component } from 'react';

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    // Log the error to console for debugging
    console.error('Error caught by ErrorBoundary:', error);
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#d32f2f', background: '#fff3e0', borderRadius: '8px' }}>          <h2>Something went wrong</h2>
          <p>The application encountered an unexpected error. The page will attempt to recover.</p>
          <button onClick={this.handleReset} style={{ padding: '0.5rem 1rem', marginTop: '1rem', background: '#ff9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}
