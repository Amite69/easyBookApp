import React from 'react';
import { ArrowRight  } from 'lucide-react';
import { formatDateString } from '../../utils/dateHelpers.js';

const BlackoutDates = ({ blackoutDates, onAdd, onRemove }) => (
  <div className="border-t border-gray-200 pt-4 sm:pt-6">
    {/* Section Header */}
    <h3 className="text-xs sm:text-sm font-medium text-gray-700 mb-1">
      Blackout dates & time
    </h3>
    
    {/* Helper Text */}
    <p className="text-xs text-gray-500 mb-3 sm:mb-4">
      Dates you're not available on like holidays and special occasions
    </p>
    
    {/* Add Blackout Date Button */}
    <div className="mb-3 sm:mb-4">
      <button
        onClick={onAdd}
        className="w-full bg-blue-50 hover:bg-blue-100 rounded-lg p-3 sm:p-4 flex items-center justify-between cursor-pointer transition-colors"
        aria-label="Add new blackout date"
      >
        {/* Button Content */}
        <div className="text-left">
          <div className="text-xs font-medium text-blue-600 uppercase">
            Set dates
          </div>
          <div className="text-sm sm:text-base font-medium text-blue-600">
            Select times
          </div>
        </div>
        
        {/* Arrow Icon */}
        <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 text-blue-600 shrink-0" />
      </button>
    </div>
    
    {/* Blackout Dates List */}
    {/* Responsive flex container with wrapping for multiple date chips */}
    <div className="flex flex-wrap gap-2">
      {blackoutDates.map((blackout) => (
        // Individual Blackout Date Chip
        <div 
          key={blackout.id} 
          className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-white border border-gray-200 rounded-full text-xs sm:text-sm text-gray-700"
        >
          {/* Date Display */}
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="text-xs sm:text-sm">
              {formatDateString(blackout.month, blackout.day, blackout.year)}
            </div>
          </div>
          
          {/* Optional Time Range Display */}
          {/* Only shown if time property exists on blackout object */}
          {blackout.time && (
            <div className="text-xs sm:text-sm text-gray-500">
              • {blackout.time.start} - {blackout.time.end}
            </div>
          )}
          
          {/* Remove Button */}
          <button
            onClick={() => onRemove(blackout.id)}
            className="ml-1 text-gray-500 hover:text-gray-700 rounded-full w-5 h-5 flex items-center justify-center shrink-0 transition-colors"
            aria-label={`Remove blackout date ${formatDateString(blackout.month, blackout.day, blackout.year)}`}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  </div>
);

export default BlackoutDates;