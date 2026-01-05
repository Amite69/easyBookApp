import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar.jsx';
import BusinessDetails from '../components/bookings/BusinessDetails.jsx';
import DayConfiguration from '../components/bookings/DayConfiguration.jsx';
import CalendarPicker from '../components/bookings/CalendarPicker.jsx';
import PartialAvailability from '../components/bookings/PartialAvailability.jsx';
import useBusinessHours from '../hooks/useBusinessHours.js';
import useBlackoutDates from '../hooks/useBlackoutDates.js';

const BookingsSetup = () => {
  // Service Configuration State
  // Stores the selected service category for proper booking flow setup
  const [serviceType, setServiceType] = useState('Hair salon - Barbershop - etc');
  
  // Business Hours Management
  // Custom hook provides business hours state and manipulation functions
  const { businessHours, toggleDay, updateDayHours } = useBusinessHours();
  
  // Blackout Dates Management
  // Custom hook provides blackout dates array and CRUD operations
  const { blackoutDates, addBlackoutDate, removeBlackoutDate } = useBlackoutDates();
  
  // Day Configuration Modal State
  // Tracks which day is being configured (null when closed)
  const [showDayConfig, setShowDayConfig] = useState(null);
  
  // Calendar Selection State
  // Initialize with current date as default selection
  const currentDate = new Date();
  const [selectedDate, setSelectedDate] = useState(currentDate.getDate());
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
  
  // Partial Availability Time Range State
  // Default business hours for partial blockout configuration
  const [partialStartTime, setPartialStartTime] = useState('9:00 AM');
  const [partialEndTime, setPartialEndTime] = useState('5:00 PM');

  /**
   * Add Full Day Blackout
   * 
   * Creates a blackout date for the entire selected day. Used when clicking
   * the "Set dates" button in the BlackoutDates component.
   */
  const handleAddBlackout = () => {
    addBlackoutDate(selectedMonth, selectedDate, selectedYear);
  };

  /**
   * Save Partial Availability Block
   * 
   * Creates a blackout date with specific time range for partial day unavailability.
   * Called when user saves partial availability configuration.
   */
  const handleSavePartial = () => {
    addBlackoutDate(selectedMonth, selectedDate, selectedYear, {
      start: partialStartTime,
      end: partialEndTime
    });
  };

  /**
   * Cancel Partial Availability Configuration
   * 
   * Resets partial time range to default values and closes the configuration.
   * Provides a clean state for next time the feature is used.
   */
  const handleCancelPartial = () => {
    setPartialStartTime('11:00 AM');
    setPartialEndTime('1:00 PM');
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar Navigation */}
      {/* Hidden on mobile/tablet, visible on desktop (lg breakpoint) */}
      <div className="hidden lg:block">
        <Sidebar activeItem="bookings" onItemClick={() => {}} />
      </div>
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        {/* Page Header with Progress Indicator */}
        <div className="max-w-l mx-auto border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Page Title */}
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-700">
              Bookings setup
            </h1>
            
            {/* Progress Bar */}
            {/* Shows current step (1 of 3) with visual progress indicator */}
            <div className="w-full sm:w-1/7 flex items-center gap-3">
              <div className="flex-1">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  {/* 33% width represents step 1 of 3 */}
                  <div 
                    className="h-full bg-blue-600 rounded-full" 
                    style={{ width: '33%' }}
                  ></div>
                </div>
              </div>
              <div className="text-xs text-gray-600">STEP 1 / 3</div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              {/* Cancel Button - Exits setup flow */}
              <button className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                Cancel
              </button>
              
              {/* Next Button - Proceeds to Step 2 */}
              <button className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                {/* "Next" text hidden on mobile to save space */}
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Page Content */}
        <div className="max-w-6xl p-4 sm:p-6 lg:p-8">
          {/* Two-Column Layout on Desktop, Stacked on Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Column: Business Details Form */}
            {/* Takes up 2/3 width on desktop, full width on mobile */}
            <div className="w-full sm:w-2/3 lg:col-span-2">
              <BusinessDetails 
                serviceType={serviceType}
                onServiceTypeChange={setServiceType}
                businessHours={businessHours}
                onDayToggle={toggleDay}
                onDayConfig={setShowDayConfig}
                blackoutDates={blackoutDates}
                onAddBlackout={handleAddBlackout}
                onRemoveBlackout={removeBlackoutDate}
              />
            </div>

            {/* Right Column: Configuration Panels */}
            {/* Stacked panels for day config, calendar, and partial availability */}
            <div className="space-y-4">
              {/* Day Hours Configuration Panel */}
              {/* Only rendered when a day is selected for configuration */}
              <DayConfiguration
                day={showDayConfig}
                businessHours={businessHours}
                onUpdate={updateDayHours}
                onClose={() => setShowDayConfig(null)}
              />

              {/* Calendar Date Picker */}
              {/* Allows selection of dates for blackout configuration */}
              <CalendarPicker 
                selectedDate={selectedDate} 
                onDateSelect={setSelectedDate}
                currentMonth={selectedMonth}
                currentYear={selectedYear}
                onMonthChange={setSelectedMonth}
                onYearChange={setSelectedYear}
                blackoutDates={blackoutDates}
              />

              {/* Partial Availability Configuration */}
              {/* Allows blocking specific time ranges on selected date */}
              <PartialAvailability
                selectedMonth={selectedMonth}
                selectedDate={selectedDate}
                selectedYear={selectedYear}
                startTime={partialStartTime}
                endTime={partialEndTime}
                onStartChange={setPartialStartTime}
                onEndChange={setPartialEndTime}
                onSave={handleSavePartial}
                onCancel={handleCancelPartial}
              />
            </div>
          </div> 
        </div>
      </div>
    </div>
  );
};

export default BookingsSetup;
