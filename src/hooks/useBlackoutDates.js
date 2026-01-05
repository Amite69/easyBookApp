import { useState } from 'react';

const useBlackoutDates = () => {
  const [blackoutDates, setBlackoutDates] = useState([]);

  const addBlackoutDate = (month, day, year, time = null) => {
    setBlackoutDates([
      ...blackoutDates,
      { id: Date.now(), month, day, year, time }
    ]);
  };

  const removeBlackoutDate = (id) => {
    setBlackoutDates(blackoutDates.filter(d => d.id !== id));
  };

  const isDateBlackedOut = (month, day, year) => {
    return blackoutDates.some(d => d.month === month && d.day === day && d.year === year);
  };

  return { blackoutDates, addBlackoutDate, removeBlackoutDate, isDateBlackedOut };
};

export default useBlackoutDates;
