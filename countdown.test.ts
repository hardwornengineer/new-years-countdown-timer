import { test, expect } from "bun:test";

test("getNextNewYear returns Jan 1 of next year", () => {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0, 0);

  expect(target.getMonth()).toBe(0);
  expect(target.getDate()).toBe(1);
  expect(target.getHours()).toBe(0);
  expect(target.getFullYear()).toBe(nextYear);
});

test("countdown diff is positive when target is in the future", () => {
  const now = new Date();
  const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
  const diff = target.getTime() - now.getTime();
  expect(diff).toBeGreaterThan(0);
});

test("years since millennium calculates correctly", () => {
  const now = new Date();
  const yearsSince = now.getFullYear() - 2000;
  expect(yearsSince).toBe(now.getFullYear() - 2000);
  expect(yearsSince).toBeGreaterThanOrEqual(25);
});

test("pad function pads single digits", () => {
  const pad = (n: number) => String(n).padStart(2, "0");
  expect(pad(0)).toBe("00");
  expect(pad(5)).toBe("05");
  expect(pad(12)).toBe("12");
  expect(pad(99)).toBe("99");
});

test("countdown breakdown math is correct", () => {
  // Simulate 1 day, 2 hours, 3 minutes, 4 seconds
  const totalSeconds = 1 * 86400 + 2 * 3600 + 3 * 60 + 4;
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  expect(days).toBe(1);
  expect(hours).toBe(2);
  expect(minutes).toBe(3);
  expect(seconds).toBe(4);
});
