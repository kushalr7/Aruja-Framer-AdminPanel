// src/components/ui/Loader.jsx
import React from "react";

/**
 * Animated Loader with expanding/collapsing circle effect.
 * Modern UI/UX, centered, with optional blur overlay and loading text.
 * Now supports dark/light mode.
 */
const Loader = ({ blur = true, text = "Loading..." }) => {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-300 ${
        blur
          ? "backdrop-blur-sm bg-black/10 dark:bg-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Expanding Circle Animation */}
        <span className="relative flex items-center justify-center">
          {/* Expanding pulse circle */}
          <span className="absolute block h-12 w-12 rounded-full bg-blue-300/40 dark:bg-blue-800/40 animate-loader-pulse"></span>
          {/* Static main circle */}
          <span className="relative block h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 dark:from-blue-700 dark:to-indigo-700 shadow-lg"></span>
        </span>
        <span
          className="text-lg
    font-bold
    tracking-wide
    uppercase
    bg-gradient-to-r
    from-blue-500
    via-indigo-500
    to-pink-500
    bg-clip-text
    text-transparent
    drop-shadow-md
    animate-pulse
    dark:from-blue-400
    dark:via-indigo-400
    dark:to-pink-400
  "
        >
          {text}
        </span>
      </div>
    </div>
  );
};

// export default Loader;


// import React from "react";

const Loader1 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark text-dark dark:text-light transition-colors">
      <div className="flex flex-col items-center gap-4">
        <svg
          className="animate-spin h-10 w-10 text-primary"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          ></path>
        </svg>
        <p className="text-sm font-medium">Loading, please wait...</p>
      </div>
    </div>
  );
};

export default Loader;
