import React, { useState } from 'react';
import { Clock, ChevronRight } from 'lucide-react';
import TimePicker from '../common/TimePicker.jsx';
import { formatDateString } from '../../utils/dateHelpers.js';
import { calculateDuration } from '../../utils/timeHelpers.js';

const PartialAvailability = ({ 
  selectedMonth, 
  selectedDate, 
  selectedYear, 
  startTime, 
  endTime, 
  onStartChange, 
  onEndChange, 
  onSave, 
  onCancel 
}) => {
  // Local State for Feature Toggle
  // Controls whether partial availability is enabled for this date
  // Prevents accidental partial blocks - user must explicitly opt-in
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="bg-white rounded-lg p-3 sm:p-4">
      {/* Opt-in Checkbox Section */}
      {/* User must enable this feature to configure partial availability */}
      <div className="mb-3 sm:mb-4">
        <label className="flex items-start gap-3 cursor-pointer">
          {/* Enable/Disable Checkbox */}
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="form-checkbox h-4 w-4 text-blue-600 cursor-pointer mt-1"
            aria-label="Enable partial availability"
          />
          
          {/* Feature Description */}
          <div>
            <div className="text-sm sm:text-sm font-semibold text-gray-600">
              Set partial availability
            </div>
            <div className="text-xs text-gray-500">
              Block out time on a specific day
            </div>
          </div>
        </label>
      </div>

      {/* Time Range Selection */}
      {/* Two time pickers for start and end times of the blocked period */}
      {/* Disabled when feature is not enabled via checkbox */}
      <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4">
        {/* Start Time Picker */}
        <div className="flex-1">
          <TimePicker 
            value={startTime} 
            onChange={onStartChange} 
            disabled={!enabled}
            aria-label="Block start time"
          />
        </div>
        
        {/* End Time Picker */}
        <div className="flex-1">
          <TimePicker 
            value={endTime} 
            onChange={onEndChange} 
            disabled={!enabled}
            aria-label="Block end time"
          />
        </div>
      </div>

      {/* Summary Card */}
      {/* Displays the configured block details including date, time range, and duration */}
      <div className="bg-gray-50 rounded-lg p-2 sm:p-3 mb-3 sm:mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
        {/* Date and Time Range */}
        <div>
          {/* Formatted date string (e.g., "January 15, 2024") */}
          <div className="text-xs sm:text-sm font-medium text-gray-900">
            {formatDateString(selectedMonth, selectedDate, selectedYear)}
          </div>
          
          {/* Time range display */}
          <div className="text-xs text-gray-500">
            {startTime} - {endTime}
          </div>
        </div>
        
        {/* Duration Indicator */}
        {/* Calculates and displays total blocked time duration */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Clock className="w-3 h-3" />
          {calculateDuration(startTime, endTime)}
        </div>
      </div>

      {/* Action Buttons Section */}
      <div className="border-t border-gray-100 pt-3 sm:pt-4 flex gap-2">
        {/* Cancel Button */}
        {/* Resets enabled state and calls parent cancel handler */}
        <button
          onClick={() => { 
            setEnabled(false); 
            onCancel(); 
          }}
          className="flex-1 sm:flex-none px-3 py-1.5 text-xs sm:text-sm text-gray-700 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer transition-colors"
          aria-label="Cancel partial availability"
        >
          Cancel
        </button>
        
        {/* Save Button */}
        {/* Only enabled when checkbox is checked - prevents accidental saves */}
        {/* Calls onSave and resets enabled state on successful save */}
        <button
          onClick={() => { 
            if (enabled) { 
              onSave(); 
              setEnabled(false); 
            } 
          }}
          disabled={!enabled}
          className={`flex-1 sm:flex-none px-3 py-1.5 text-xs sm:text-sm text-white rounded flex items-center justify-center gap-1 transition-colors ${
            enabled 
              ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer' 
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
          aria-label="Save partial availability"
        >
          Save <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default PartialAvailability;