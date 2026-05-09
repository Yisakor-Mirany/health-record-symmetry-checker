const { isHealthRecordSymmetric } = require('../src/isHealthRecordSymmetric');
const { buildList, listToArray } = require('../src/helpers');

// ── Normal cases ─────────────────────────────────────────────────────────────

describe('Normal cases', () => {
  test('[1, 2, 3, 2, 1] is symmetric (odd length palindrome)', () => {
    const head = buildList([1, 2, 3, 2, 1]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  test('[1, 2, 2, 1] is symmetric (even length palindrome)', () => {
    const head = buildList([1, 2, 2, 1]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  test('[80, 90, 100, 90, 80] is symmetric (health metric readings)', () => {
    const head = buildList([80, 90, 100, 90, 80]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  test('[1, 2, 3] is NOT symmetric', () => {
    const head = buildList([1, 2, 3]);
    expect(isHealthRecordSymmetric(head)).toBe(false);
  });

  test('[1, 2] (two different nodes) is NOT symmetric', () => {
    const head = buildList([1, 2]);
    expect(isHealthRecordSymmetric(head)).toBe(false);
  });
});

// ── Edge cases ───────────────────────────────────────────────────────────────

describe('Edge cases', () => {
  test('empty list (null) is symmetric', () => {
    expect(isHealthRecordSymmetric(null)).toBe(true);
  });

  test('single node is symmetric', () => {
    const head = buildList([42]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  test('[5, 5] (two identical nodes) is symmetric', () => {
    const head = buildList([5, 5]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  test('[1, 2, 3, 4] (even length, non-palindrome) is NOT symmetric', () => {
    const head = buildList([1, 2, 3, 4]);
    expect(isHealthRecordSymmetric(head)).toBe(false);
  });
});

// ── List integrity ────────────────────────────────────────────────────────────

describe('List integrity after check', () => {
  test('original list is restored after a symmetric check', () => {
    const original = [1, 2, 3, 2, 1];
    const head = buildList(original);
    isHealthRecordSymmetric(head);
    expect(listToArray(head)).toEqual(original);
  });

  test('original list is restored after a non-symmetric check', () => {
    const original = [1, 2, 3];
    const head = buildList(original);
    isHealthRecordSymmetric(head);
    expect(listToArray(head)).toEqual(original);
  });
});
