import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DAYS_OF_WEEK, MONTHS } from '../../constants/calendar.js';
import { getDaysInMonth, getFirstDayOfMonth } from '../../utils/dateHelpers.js';


const CalendarPicker = ({ 
  selectedDate, 
  onDateSelect, 
  currentMonth, 
  currentYear, 
  onMonthChange, 
  onYearChange, 
  blackoutDates 
}) => {
  // Calendar Calculations
  // Calculate total days in current month for rendering
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  
  // Get day of week (0-6) that the month starts on for proper grid alignment
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  
  // Today's date values for highlighting current day
  const today = new Date().getDate();
  const todayMonth = new Date().getMonth();
  const todayYear = new Date().getFullYear();

  /**
   * Navigate to Previous Month
   * Handles year rollback when navigating from January to December
   */
  const prevMonth = () => {
    if (currentMonth === 0) {
      // Roll back to December of previous year
      onMonthChange(11);
      onYearChange(currentYear - 1);
    } else {
      onMonthChange(currentMonth - 1);
    }
  };

  /**
   * Navigate to Next Month
   * Handles year rollover when navigating from December to January
   */
  const nextMonth = () => {
    if (currentMonth === 11) {
      // Roll forward to January of next year
      onMonthChange(0);
      onYearChange(currentYear + 1);
    } else {
      onMonthChange(currentMonth + 1);
    }
  };

  /**
   * Check if Date is Blacked Out
   * Determines if a given day is marked as unavailable
   * 
   * @param {number} day - Day of month to check
   * @returns {boolean} True if date is blacked out, false otherwise
   */
  const isDateBlackedOut = (day) => {
    return blackoutDates.some(d => 
      d.month === currentMonth && 
      d.day === day && 
      d.year === currentYear
    );
  };

  return (
    <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
      {/* Calendar Header with Month/Year and Navigation */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        {/* Current Month and Year Display */}
        <h3 className="font-medium text-sm sm:text-lg text-gray-700">
          {MONTHS[currentMonth]} {currentYear}
        </h3>
        
        {/* Navigation Controls */}
        <div className="flex gap-2">
          {/* Previous Month Button */}
          <button 
            onClick={prevMonth} 
            className="p-1 hover:bg-gray-100 rounded cursor-pointer transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {/* Next Month Button */}
          <button 
            onClick={nextMonth} 
            className="p-1 hover:bg-gray-100 rounded cursor-pointer transition-colors"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Day of Week Headers */}
      {/* Grid showing abbreviated day names (Su, Mo, Tu, etc.) */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
            {/* Display first two letters of day name */}
            {day.substring(0, 2)}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty Cells for Days Before Month Start */}
        {/* Creates offset to align first day with correct day of week */}
        {Array.from({ length: firstDay }, (_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}
        
        {/* Calendar Day Cells */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          
          // Determine visual state of this date
          const isToday = day === today && currentMonth === todayMonth && currentYear === todayYear;
          const isSelected = day === selectedDate;
          const isBlackedOut = isDateBlackedOut(day);
          
          return (
            <button
              key={day}
              onClick={() => onDateSelect(day)}
              className={`aspect-square flex items-center justify-center text-sm rounded-full cursor-pointer relative transition-colors ${
                // Blacked out dates have blue background and cannot be selected
                isBlackedOut ? 'bg-blue-100 text-blue-600 hover:bg-blue-100' : 'hover:bg-blue-100'
              } ${
                // Today's date has blue border and bold text
                isToday ? 'border-2 border-blue-600 text-blue-600 font-semibold' : ''
              } ${
                // Selected date (if not today) has solid blue background
                isSelected && !isToday ? 'bg-blue-600 text-white hover:bg-blue-700' : ''
              }`}
              aria-label={`Select ${MONTHS[currentMonth]} ${day}, ${currentYear}`}
              aria-pressed={isSelected}
            >
              {day}
              
              {/* Blackout Indicator Dot */}
              {/* Small dot displayed below date number for blacked out dates */}
              {isBlackedOut && (
                <div className="absolute bottom-0.5 w-1 h-1 bg-blue-600 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarPicker;
