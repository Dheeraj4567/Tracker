import { describe, expect, it } from 'vitest';
import { validateLogin, validateSignup, validateWeight } from './validation';

describe('login validation', () => {
  it('requires an email shape and password', () => {
    expect(validateLogin({ email: '', password: '' })).toEqual({
      email: 'Enter a valid email address',
      password: 'Password is required',
    });
  });

  it('accepts complete credentials', () => {
    expect(validateLogin({ email: 'user@example.com', password: 'secret' })).toEqual({});
  });
});

describe('signup validation', () => {
  it('rejects weak or mismatched passwords', () => {
    const result = validateSignup({ name: 'Alex', email: 'alex@example.com', password: 'abcdefgh', confirmPassword: 'other' });
    expect(result.password).toBe('Include letters and numbers');
    expect(result.confirmPassword).toBe('Passwords do not match');
  });

  it('accepts a valid profile', () => {
    expect(validateSignup({ name: 'Alex', email: 'alex@example.com', password: 'strength10', confirmPassword: 'strength10' })).toEqual({});
  });
});

describe('weight validation', () => {
  it.each([
    ['abc'],
    ['5'],
    ['900'],
  ])('rejects invalid weight %s', (weight) => {
    expect(validateWeight({ weight }).weight).toBeDefined();
  });

  it('rejects future measurements', () => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    expect(validateWeight({ weight: '75', date: tomorrow }).date).toBe('Date cannot be in the future');
  });
});
