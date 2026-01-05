import React from 'react';
import { ChevronRight } from 'lucide-react';
import { generateTimeOptions } from '../../utils/timeHelpers.js';


const TimePicker = ({ value, onChange, disabled = false }) => {
  // Generate Time Options
  // Creates array of time strings in consistent format (e.g., ["12:00 AM", "12:15 AM", ...])
  // Interval and format determined by generateTimeOptions utility function
  const timeOptions = generateTimeOptions();

  return (
    <div className="relative">
      {/* Native Select Element */}
      {/* Using native select for better accessibility and mobile experience */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`w-full px-3 py-2 border border-gray-300 rounded-lg appearance-none text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          // Conditional styling based on disabled state
          disabled 
            ? 'bg-gray-100 text-gray-500 cursor-not-allowed' 
            : 'bg-gray-100 cursor-pointer'
        }`}
        aria-label="Select time"
      >
        {/* Time Options List */}
        {/* Maps generated time strings to option elements */}
        {timeOptions.map((time, i) => (
          <option key={i} value={time}>
            {time}
          </option>
        ))}
      </select>
      
      {/* Custom Dropdown Icon */}
      {/* Chevron rotated 90° to create downward arrow */}
      {/* Positioned absolutely to overlay native dropdown arrow (hidden via appearance-none) */}
      {/* pointer-events-none ensures clicks pass through to the select element */}
      <ChevronRight 
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" 
        aria-hidden="true"
      />
    </div>
  );
};

export default TimePicker;