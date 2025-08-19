import React from "react";

// Simple skeleton loader for cards, lists, or sections
const SkeletonLoader = ({ height = 24, width = "100%", className = "", style = {}, rounded = "lg", count = 1 }) => {
  return (
    <div>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-gray-200 dark:bg-gray-700 ${rounded} ${className}`}
          style={{ height, width, marginBottom: 12, ...style }}
        />
      ))}
    </div>
  );
};

export default SkeletonLoader;
