/**
 * Represents a single node in a singly linked list.
 * Each node holds one health metric value (e.g., heart rate, blood pressure reading).
 */
class ListNode {
  /**
   * @param {*} value - The health metric value stored in this node.
   * @param {ListNode|null} next - Pointer to the next node (null if tail).
   */
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

module.exports = { ListNode };
