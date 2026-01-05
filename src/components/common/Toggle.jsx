import React from 'react';

const Toggle = ({ enabled, onChange }) => (
  // Toggle Button Container
  // Acts as the track/background of the switch
  <button
    onClick={() => onChange(!enabled)}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
      // Dynamic background color based on state
      enabled ? 'bg-blue-600' : 'bg-gray-200'
    }`}
    role="switch"
    aria-checked={enabled}
    aria-label="Toggle switch"
  >
    {/* Toggle Circle/Thumb */}
    {/* White circle that slides left/right to indicate state */}
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
        // Translate position based on enabled state
        // translate-x-6 moves circle to right (enabled)
        // translate-x-1 moves circle to left (disabled)
        enabled ? 'translate-x-6' : 'translate-x-1'
      }`}
      aria-hidden="true"
    />
  </button>
);

export default Toggle;
