import { format, parseISO } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMM dd, yyyy');
};

export const formatTime = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'hh:mm a');
};

export const formatNumber = (num, decimals = 0) => {
  if (isNaN(num)) return '0';
  return parseFloat(num).toFixed(decimals);
};

export const formatWeight = (weight) => {
  return `${formatNumber(weight, 1)} kg`;
};

export const formatCalories = (calories) => {
  return `${formatNumber(calories, 0)} cal`;
};

export const formatProtein = (protein) => {
  return `${formatNumber(protein, 1)}g`;
};

export const formatSteps = (steps) => {
  return steps.toLocaleString();
};

export default {
  formatDate,
  formatTime,
  formatNumber,
  formatWeight,
  formatCalories,
  formatProtein,
  formatSteps,
};
