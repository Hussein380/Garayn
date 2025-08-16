import React from "react";

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function Logo({
  className = "",
  width = 140,
  height = 40,
}: LogoProps) {
  return (
    <div
      className={`flex items-center space-x-3 ${className}`}
      style={{ width, height }}
    >
      {/* Icon - Geometric Q with modern styling */}
      <div className="relative flex-shrink-0">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary"
        >
          {/* Main Q circle */}
          <circle
            cx="16"
            cy="16"
            r="12"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Inner geometric elements */}
          <path
            d="M12 12L20 20M20 12L12 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Q tail */}
          <path
            d="M22 22L26 26"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Additional geometric accent */}
          <circle
            cx="16"
            cy="16"
            r="3"
            fill="currentColor"
            className="opacity-20"
          />
        </svg>
      </div>

      {/* Brand Name */}
      <div className="flex flex-col justify-center">
        <span className="text-2xl font-bold text-heading tracking-tight leading-none">
          Quantro
        </span>
        <span className="text-xs text-body uppercase tracking-wider leading-none mt-0.5">
          Digital Solutions
        </span>
      </div>
    </div>
  );
}

// Alternative minimal version for smaller spaces
export function LogoMini({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <circle
          cx="16"
          cy="16"
          r="12"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M12 12L20 20M20 12L12 20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M22 22L26 26"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="16"
          cy="16"
          r="3"
          fill="currentColor"
          className="opacity-20"
        />
      </svg>
      <span className="text-lg font-bold text-heading tracking-tight">
        Quantro
      </span>
    </div>
  );
}
