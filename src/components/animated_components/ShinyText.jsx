const ShinyText = ({ text, disabled = false, speed = 5, className = '', colorScheme = 'default' }) => {
  const animationDuration = `${speed}s`;

  // Color scheme configurations
  const colorSchemes = {
    default: {
      textColor: 'text-[#b5b5b5a4]',
      backgroundImage: 'linear-gradient(120deg, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 60%)'
    },
    purple: {
      textColor: 'text-purple-500',
      backgroundImage: 'linear-gradient(120deg, rgba(147, 51, 234, 0) 40%, rgba(147, 51, 234, 0.8) 50%, rgba(147, 51, 234, 0) 60%)'
    },
    blue: {
      textColor: 'text-blue-500',
      backgroundImage: 'linear-gradient(120deg, rgba(59, 130, 246, 0) 40%, rgba(59, 130, 246, 0.8) 50%, rgba(59, 130, 246, 0) 60%)'
    },
    gold: {
      textColor: 'text-yellow-500',
      backgroundImage: 'linear-gradient(120deg, rgba(245, 158, 11, 0) 40%, rgba(245, 158, 11, 0.8) 50%, rgba(245, 158, 11, 0) 60%)'
    },
    pink: {
      textColor: 'text-pink-500',
      backgroundImage: 'linear-gradient(120deg, rgba(236, 72, 153, 0) 40%, rgba(236, 72, 153, 0.8) 50%, rgba(236, 72, 153, 0) 60%)'
    },
    gradient: {
      textColor: 'text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500',
      backgroundImage: 'linear-gradient(120deg, rgba(147, 51, 234, 0) 30%, rgba(59, 130, 246, 0.8) 50%, rgba(236, 72, 153, 0) 70%)'
    }
  };

  const selectedScheme = colorSchemes[colorScheme] || colorSchemes.default;

  return (
    <div
      className={`${selectedScheme.textColor} bg-clip-text inline-block ${disabled ? '' : 'animate-shine'} ${className}`}
      style={{
        backgroundImage: selectedScheme.backgroundImage,
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        animationDuration: animationDuration,
      }}
    >
      {text}
    </div>
  );
};

export default ShinyText;

// tailwind.config.js
// module.exports = {
//   theme: {
//     extend: {
//       keyframes: {
//         shine: {
//           '0%': { 'background-position': '100%' },
//           '100%': { 'background-position': '-100%' },
//         },
//       },
//       animation: {
//         shine: 'shine 5s linear infinite',
//       },
//     },
//   },
//   plugins: [],
// };