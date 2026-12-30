import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from '../src/App';
import { generateTest } from '../src/generator';
import { examLabels, questions } from './data';

vi.mock('../src/generator', () => ({ generateTest: vi.fn() }));

beforeEach(() => {
  vi.stubGlobal('fetch', async () => ({ ok: true, json: async () => examLabels }));
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('opens on the home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'SAT Prep, Decoded' })).toBeTruthy();
});

test('the dashboard keeps working when a filter leaves out a module', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }));
  fireEvent.click(await screen.findByRole('checkbox', { name: 'Module 1' }));

  const shown = examLabels.math.filter(([, module]) => module === '1').length;
  expect(screen.getByText('Total Questions').nextSibling.textContent).toBe(String(shown));
  expect(screen.getAllByText('Module 2 (Hard):')[0].nextSibling.textContent).toBe('—');
});

test('the dashboard lists tests in number order', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }));
  const tests = await screen.findAllByRole('checkbox', { name: /^Test \d+$/ });
  expect(tests.map((box) => box.closest('label').textContent)).toEqual([4, 5, 6, 7, 8, 9, 10].map((n) => `Test ${n}`));
});

test('a generated test can be read through', async () => {
  const module = questions.math.slice(0, 2);
  generateTest.mockResolvedValue({ math: { test_id: 'ABC234', module_1: module, module_2A: module, module_2B: module } });
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Generate Test' }));
  fireEvent.click(await screen.findByRole('button', { name: /Generate Test\s*→/ }));

  expect(await screen.findByText('ABC234')).toBeTruthy();
  expect(screen.getByText('1 of 2')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }));
  expect(screen.getByText('2 of 2')).toBeTruthy();
});

test('a failed test says so and can be tried again', async () => {
  generateTest.mockRejectedValue(new Error('The solver did not load.'));
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Generate Test' }));
  fireEvent.click(await screen.findByRole('button', { name: /Generate Test\s*→/ }));

  expect((await screen.findByRole('alert')).textContent).toContain('The solver did not load.');
  expect(screen.getByRole('button', { name: /Generate Test\s*→/ }).disabled).toBe(false);
});
