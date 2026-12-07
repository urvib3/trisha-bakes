import { it, expect } from 'vitest';
import { cleanIg, igValid, cleanPhone } from '../src/lib/validate.js';
it('instagram', () => {
  expect(igValid(cleanIg('@Trisha_Bakes'))).toBe(true);
  expect(igValid(cleanIg('https://instagram.com/a.b_c/'))).toBe(true);
  expect(igValid(cleanIg('bad..name'))).toBe(false);
  expect(igValid(cleanIg('has space'))).toBe(false);
  expect(igValid('x'.repeat(31))).toBe(false);
});
it('phone', () => {
  expect(cleanPhone('(626) 555-0101')).toBe('+16265550101');
  expect(cleanPhone('1 626 555 0101')).toBe('+16265550101');
  expect(cleanPhone('555')).toBe(null);
});
