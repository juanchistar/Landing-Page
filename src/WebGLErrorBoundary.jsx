import React from "react";

/**
 * ErrorBoundary especializado para aislar cualquier falla o pérdida de contexto
 * en el Canvas WebGL 3D, garantizando que el resto de la Landing Page nunca se rompa.
 */
export default class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("WebGL background encountered an error (handled safely):", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}
