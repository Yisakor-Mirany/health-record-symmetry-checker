const { ListNode } = require('./ListNode');

/**
 * Builds a linked list from an array of values.
 * Convenience utility for testing and demos.
 *
 * @param {Array} values
 * @returns {ListNode|null} Head of the new list, or null for an empty array.
 */
function buildList(values) {
  if (!values || values.length === 0) return null;

  const head = new ListNode(values[0]);
  let current = head;

  for (let i = 1; i < values.length; i++) {
    current.next = new ListNode(values[i]);
    current = current.next;
  }

  return head;
}

/**
 * Converts a linked list back to an array.
 * Useful for assertions and debugging.
 *
 * @param {ListNode|null} head
 * @returns {Array}
 */
function listToArray(head) {
  const result = [];
  let current = head;

  while (current !== null) {
    result.push(current.value);
    current = current.next;
  }

  return result;
}

module.exports = { buildList, listToArray };
