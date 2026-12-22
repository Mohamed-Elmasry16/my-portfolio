import React from 'react';

interface RobotMascotProps {
  className?: string;
}

/**
 * Cute white-and-cyan mini AI robot mascot matching the attached video & reference screens.
 * Smooth idle floating animation + blinking glowing cyan eyes.
 */
export const RobotMascot: React.FC<RobotMascotProps> = ({ className = '' }) => {
  return (
    <div
      className={`animate-robot-float pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width="44"
        height="46"
        viewBox="0 0 64 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="botWhite" x1="16" y1="10" x2="48" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#DCEBFF" />
            <stop offset="100%" stopColor="#9CC5F5" />
          </linearGradient>
          <linearGradient id="botVisor" x1="18" y1="18" x2="46" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#08152B" />
            <stop offset="100%" stopColor="#0F274A" />
          </linearGradient>
          <radialGradient id="botGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#06B6D4" />
          </radialGradient>
        </defs>

        {/* Antenna stem + glowing cyan orb */}
        <path d="M21 15 L17 7" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="16.5" cy="6.5" r="3.2" fill="url(#botGlow)" />
        <path d="M43 15 L47 7" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="47.5" cy="6.5" r="2.6" fill="url(#botGlow)" opacity="0.85" />

        {/* Ear pods */}
        <rect x="9" y="21" width="6" height="12" rx="3" fill="#38BDF8" />
        <rect x="49" y="21" width="6" height="12" rx="3" fill="#38BDF8" />

        {/* Main rounded helmet head */}
        <rect x="13" y="13" width="38" height="28" rx="13.5" fill="url(#botWhite)" />
        {/* Head top specular highlight */}
        <ellipse cx="32" cy="17.5" rx="11" ry="2.6" fill="#FFFFFF" opacity="0.7" />

        {/* Dark glass visor */}
        <rect
          x="18.5"
          y="19.5"
          width="27"
          height="16.5"
          rx="7.5"
          fill="url(#botVisor)"
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />

        {/* Animated blinking glowing cyan eyes */}
        <g className="animate-robot-blink">
          <circle cx="26.5" cy="26.8" r="3.1" fill="#22D3EE" />
          <circle cx="27.4" cy="25.9" r="1" fill="#FFFFFF" />
          <circle cx="37.5" cy="26.8" r="3.1" fill="#22D3EE" />
          <circle cx="38.4" cy="25.9" r="1" fill="#FFFFFF" />
        </g>

        {/* Friendly cyan smile */}
        <path
          d="M28.5 31.8 C30.4 33.6, 33.6 33.6, 35.5 31.8"
          stroke="#67E8F9"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Torso */}
        <rect x="21" y="42" width="22" height="14.5" rx="7" fill="url(#botWhite)" />
        {/* Chest core glow */}
        <rect x="27.5" y="46.5" width="9" height="4.5" rx="2.25" fill="#22D3EE" />

        {/* Cute waving side arms */}
        <path d="M21 45.5 C16.5 46, 15 49.5, 16.5 52.5" stroke="#CFE5FF" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M43 45.5 C47.5 46, 49 49.5, 47.5 52.5" stroke="#CFE5FF" strokeWidth="4.2" strokeLinecap="round" />

        {/* Little perched feet sitting on the navbar */}
        <rect x="23.5" y="55" width="6.5" height="6" rx="3" fill="#B6D7FA" />
        <rect x="34" y="55" width="6.5" height="6" rx="3" fill="#B6D7FA" />
      </svg>
    </div>
  );
};
