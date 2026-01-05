import { MONTHS } from '../constants/calendar.js';

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

const formatDateString = (month, day, year) => {
  return `${MONTHS[month]} ${day}, ${year}`;
};

export { getDaysInMonth, getFirstDayOfMonth, formatDateString };
