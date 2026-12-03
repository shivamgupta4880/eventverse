"use client";

import { Component, type ReactNode } from "react";

/** Swaps in `fallback` if a child throws, e.g. when WebGL can't start. */
export default class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("3D scene disabled:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
