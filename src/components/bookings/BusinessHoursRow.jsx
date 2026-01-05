import React from 'react';
import { ChevronRight } from 'lucide-react';
import Toggle from '../common/Toggle.jsx';

const BusinessHoursRow = ({ day, enabled, startTime, endTime, onToggle, onConfigure }) => (
  <div className="flex items-center justify-between py-2 sm:py-3 border-b border-gray-100">
    {/* Left Section: Toggle and Day Name */}
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Toggle Switch */}
      {/* Enables/disables the business for this specific day */}
      <Toggle enabled={enabled} onChange={onToggle} />
      
      {/* Day Label */}
      {/* Fixed width ensures consistent alignment across all rows */}
      <span className="text-xs sm:text-sm font-medium text-gray-700 w-20 sm:w-24">
        {day}
      </span>
    </div>
    
    {/* Right Section: Time Display or Closed Status */}
    <div className="flex items-center gap-2">
      {enabled ? (
        <>
          {/* Full Time Range Display (Desktop) */}
          {/* Shows complete time range on larger screens */}
          <span className="text-xs sm:text-sm text-gray-600 hidden sm:inline">
            {startTime} - {endTime}
          </span>
          
          {/* Abbreviated Time Display (Mobile) */}
          {/* Shows only start time on mobile to save space */}
          <span className="text-xs sm:text-sm text-gray-600 sm:hidden">
            {startTime}
          </span>
          
          {/* Configure Button */}
          {/* Opens time picker modal for detailed hour configuration */}
          <button 
            onClick={onConfigure} 
            className="text-gray-400 hover:text-gray-600 cursor-pointer shrink-0 transition-colors"
            aria-label={`Configure hours for ${day}`}
          >
            <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
          </button>
        </>
      ) : (
        /* Closed Status */
        /* Displayed when toggle is disabled */
        <span className="text-xs sm:text-sm text-gray-500">
          Closed
        </span>
      )}
    </div>
  </div>
);

export default BusinessHoursRow;