"use client";

import { useEffect, useState } from "react";

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState({
    loadTime: 0,
    domContentLoaded: 0,
    firstContentfulPaint: 0,
    largestContentfulPaint: 0,
  });

  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV !== "development") return;

    const startTime = performance.now();

    // DOM Content Loaded
    const handleDOMContentLoaded = () => {
      const domTime = performance.now() - startTime;
      setMetrics((prev) => ({ ...prev, domContentLoaded: domTime }));
    };

    // Load Complete
    const handleLoad = () => {
      const loadTime = performance.now() - startTime;
      setMetrics((prev) => ({ ...prev, loadTime }));
    };

    // First Contentful Paint
    const handleFCP = () => {
      const fcp = performance.now() - startTime;
      setMetrics((prev) => ({ ...prev, firstContentfulPaint: fcp }));
    };

    // Largest Contentful Paint
    const handleLCP = () => {
      const lcp = performance.now() - startTime;
      setMetrics((prev) => ({ ...prev, largestContentfulPaint: lcp }));
    };

    // Listen for performance events
    document.addEventListener("DOMContentLoaded", handleDOMContentLoaded);
    window.addEventListener("load", handleLoad);

    // Performance Observer for FCP and LCP
    if ("PerformanceObserver" in window) {
      const fcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          handleFCP();
        }
      });
      fcpObserver.observe({ entryTypes: ["paint"] });

      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length > 0) {
          handleLCP();
        }
      });
      lcpObserver.observe({ entryTypes: ["largest-contentful-paint"] });
    }

    return () => {
      document.removeEventListener("DOMContentLoaded", handleDOMContentLoaded);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  // Only show in development
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 text-white p-4 rounded-lg text-xs font-mono z-50">
      <div className="font-bold mb-2">Performance Metrics</div>
      <div>Load Time: {metrics.loadTime.toFixed(0)}ms</div>
      <div>DOM Ready: {metrics.domContentLoaded.toFixed(0)}ms</div>
      <div>FCP: {metrics.firstContentfulPaint.toFixed(0)}ms</div>
      <div>LCP: {metrics.largestContentfulPaint.toFixed(0)}ms</div>
    </div>
  );
}
