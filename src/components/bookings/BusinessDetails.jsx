import React from 'react';
import BusinessHoursRow from './BusinessHoursRow.jsx';
import BlackoutDates from './BlackoutDates.jsx';

const BusinessDetails = ({ 
  serviceType, 
  onServiceTypeChange, 
  businessHours, 
  onDayToggle, 
  onDayConfig, 
  blackoutDates, 
  onAddBlackout, 
  onRemoveBlackout 
}) => (
  <div>
    {/* Page Header */}
    <h2 className="text-base sm:text-lg font-semibold text-gray-700 mb-2 sm:mb-4">
      Business details
    </h2>

    {/* Service Type Selection Section */}
    <div className="mb-4 sm:mb-6">
      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
        What type of service do you offer?
      </label>
      
      {/* Service Type Dropdown */}
      {/* Allows business owner to categorize their service for proper booking flow */}
      <select
        value={serviceType}
        onChange={(e) => onServiceTypeChange(e.target.value)}
        className="w-full mb-4 px-3 py-2 border border-gray-300 rounded-lg bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        <option>Hair salon - Barbershop - etc</option>
        <option>Spa & Wellness</option>
        <option>Fitness & Training</option>
        <option>Consulting</option>
      </select>
    </div>

    {/* Business Hours Section */}
    <div className="mb-4 sm:mb-6">
      {/* Section Header */}
      <div className="mb-1">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
          Your business hours
        </h3>
        <span className="text-xs text-gray-500">
          When can clients book with you?
        </span>
      </div>
      
      {/* Days of the Week List */}
      {/* Iterates through businessHours object to render a row for each day */}
      <div className="space-y-0">
        {Object.entries(businessHours).map(([day, hours]) => (
          <BusinessHoursRow
            key={day}
            // Capitalize first letter of day name for display (e.g., "monday" -> "Monday")
            day={day.charAt(0).toUpperCase() + day.slice(1)}
            enabled={hours.enabled}
            startTime={hours.start}
            endTime={hours.end}
            onToggle={() => onDayToggle(day)}
            onConfigure={() => onDayConfig(day)}
          />
        ))}
      </div>
    </div>

    {/* Blackout Dates Section */}
    {/* Manages dates when business is closed for holidays or special occasions */}
    <BlackoutDates 
      blackoutDates={blackoutDates}
      onAdd={onAddBlackout}
      onRemove={onRemoveBlackout}
    />
  </div>
);

export default BusinessDetails;