import { useState } from 'react';

const useBusinessHours = () => {
  const [businessHours, setBusinessHours] = useState({
    sunday: { enabled: false, start: '9:00 AM', end: '7:00 PM' },
    monday: { enabled: true, start: '9:00 AM', end: '7:00 PM' },
    tuesday: { enabled: true, start: '9:00 AM', end: '7:00 PM' },
    wednesday: { enabled: true, start: '9:00 AM', end: '7:00 PM' },
    thursday: { enabled: true, start: '9:00 AM', end: '7:00 PM' },
    friday: { enabled: true, start: '9:00 AM', end: '7:00 PM' },
    saturday: { enabled: false, start: '9:00 AM', end: '7:00 PM' }
  });

  const toggleDay = (day) => {
    setBusinessHours({
      ...businessHours,
      [day]: { ...businessHours[day], enabled: !businessHours[day].enabled }
    });
  };

  const updateDayHours = (day, field, value) => {
    setBusinessHours({
      ...businessHours,
      [day]: { ...businessHours[day], [field]: value }
    });
  };

  return { businessHours, toggleDay, updateDayHours };
};

export default useBusinessHours;
