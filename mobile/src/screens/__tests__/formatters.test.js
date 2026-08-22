import {
  formatNumber,
  formatWeight,
  formatCalories,
  formatProtein,
} from '../../utils/formatters';

describe('mobile formatting edge cases', () => {
  test('renders invalid and fractional values safely', () => {
    expect(formatNumber(Number.NaN)).toBe('0');
    expect(formatWeight('72.45')).toBe('72.5 kg');
    expect(formatCalories('1800')).toBe('1800 cal');
    expect(formatProtein(124.44)).toBe('124.4g');
  });
});
