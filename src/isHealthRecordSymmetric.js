/**
 * Checks whether a patient health record stored as a singly linked list
 * is symmetric (palindromic) — i.e., reads the same forwards and backwards.
 *
 * Algorithm (O(n) time, O(1) space):
 *   1. Find the middle node using slow/fast pointers.
 *   2. Reverse the second half of the list in place.
 *   3. Walk both halves simultaneously and compare values.
 *   4. Restore the list to its original order before returning.
 *
 * @param {import('./ListNode').ListNode|null} head - Head of the linked list.
 * @returns {boolean} true if the record is symmetric, false otherwise.
 */
function isHealthRecordSymmetric(head) {
  // An empty list or a single node is trivially symmetric.
  if (head === null || head.next === null) return true;

  // ── Step 1: Find the middle ──────────────────────────────────────────────
  // slow advances one step; fast advances two steps.
  // When fast reaches the end, slow is at the midpoint.
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // ── Step 2: Reverse the second half ─────────────────────────────────────
  // `slow` is now the head of the second half.
  let secondHalfHead = reverseList(slow);
  // Keep a reference so we can restore the list afterwards.
  let secondHalfHeadCopy = secondHalfHead;

  // ── Step 3: Compare both halves ──────────────────────────────────────────
  let left = head;
  let right = secondHalfHead;
  let isSymmetric = true;

  // The second half is shorter or equal in length to the first half,
  // so we iterate until the right pointer is exhausted.
  while (right !== null) {
    if (left.value !== right.value) {
      isSymmetric = false;
      break;
    }
    left = left.next;
    right = right.next;
  }

  // ── Step 4: Restore the original list ───────────────────────────────────
  // Re-reverse the second half so the caller's list is unchanged.
  reverseList(secondHalfHeadCopy);

  return isSymmetric;
}

/**
 * Reverses a linked list in place and returns the new head.
 *
 * @param {import('./ListNode').ListNode|null} head
 * @returns {import('./ListNode').ListNode|null} New head of the reversed list.
 */
function reverseList(head) {
  let prev = null;
  let current = head;

  while (current !== null) {
    const nextNode = current.next;
    current.next = prev;
    prev = current;
    current = nextNode;
  }

  return prev; // prev is the new head after the loop
}

module.exports = { isHealthRecordSymmetric };
