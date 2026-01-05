import React from 'react';
import { ChevronRight } from 'lucide-react';
import TimePicker from '../common/TimePicker.jsx';


const DayConfiguration = ({ day, businessHours, onUpdate, onClose }) => {
  // Early Return Guard
  // If no day is selected, don't render the component
  if (!day) return null;

  return (
    <div className="bg-gray-100 rounded-lg p-3 sm:p-4">
      {/* Header Section */}
      {/* Capitalize first letter of day name for display */}
      <h3 className="font-medium text-xs sm:text-lg text-gray-900">
        {day.charAt(0).toUpperCase() + day.slice(1)}
      </h3>
      
      {/* Helper Text */}
      <p className="text-xs text-gray-500 mb-3 sm:mb-4">
        Set opening and closing hours
      </p>
    
      {/* Time Selection Section */}
      {/* Two time pickers arranged horizontally for start and end times */}
      <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4">
        {/* Opening Time Picker */}
        <div className="flex-1">
          <TimePicker
            value={businessHours[day].start}
            onChange={(val) => onUpdate(day, 'start', val)}
            aria-label="Opening time"
          />
        </div>
        
        {/* Closing Time Picker */}
        <div className="flex-1">
          <TimePicker
            value={businessHours[day].end}
            onChange={(val) => onUpdate(day, 'end', val)}
            aria-label="Closing time"
          />
        </div>
      </div>

      {/* Action Buttons Section */}
      <div className="flex gap-2">
        {/* Cancel Button */}
        {/* Closes configuration panel without saving changes */}
        <button
          onClick={onClose}
          className="flex-1 sm:flex-none px-3 py-1.5 text-xs sm:text-sm text-gray-700 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer transition-colors"
          aria-label="Cancel changes"
        >
          Cancel
        </button>
        
        {/* Save Button */}
        {/* Closes panel and persists time changes */}
        {/* Note: Currently both buttons call onClose - parent component handles saving via onUpdate */}
        <button
          onClick={onClose}
          className="flex-1 sm:flex-none px-3 py-1.5 text-xs sm:text-sm text-white bg-blue-600 rounded hover:bg-blue-700 flex items-center justify-center gap-1 cursor-pointer transition-colors"
          aria-label="Save changes"
        >
          Save <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default DayConfiguration;