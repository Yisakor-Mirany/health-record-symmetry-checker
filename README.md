# Health Record Symmetry Checker

## Problem Summary

Given a patient health record stored as a **singly linked list**, determine whether the sequence of values is **symmetric (palindromic)** — meaning it reads the same forwards and backwards.

For example, a series of blood-pressure readings `[80, 90, 100, 90, 80]` is symmetric; `[80, 90, 100]` is not.

---

## Clarifying Questions

Before implementing a production version, these questions should be answered with a domain expert or product owner:

| # | Question | Why it matters |
|---|----------|----------------|
| 1 | **Can health metric values be numbers, strings, or both?** | Affects the equality check — `120` and `"120"` are not strictly equal in JavaScript. |
| 2 | **Should an empty record be considered symmetric?** | Defines the base case; this implementation returns `true` for an empty list. |
| 3 | **Should the function preserve the original linked list after checking?** | Reversing in place is destructive; callers may hold references to internal nodes. This implementation **restores** the list. |
| 4 | **Are duplicate values allowed?** | They are in this implementation — `[1, 1, 1]` is considered symmetric. |
| 5 | **Can values be floating-point numbers?** | Floating-point equality (`0.1 + 0.2 !== 0.3`) can cause unexpected results. Consider tolerances for continuous sensor data. |
| 6 | **What is the maximum list length?** | Long lists will still run in O(n) time and O(1) space, but stack overflow is possible if a recursive approach is used instead. |

---

## Approach

### Efficient: Slow/Fast Pointer + In-Place Reversal

1. **Find the middle** using two pointers — `slow` moves one step at a time, `fast` moves two. When `fast` hits the end, `slow` is at the midpoint.
2. **Reverse the second half** in place (O(1) extra space).
3. **Compare** the first half (starting at `head`) with the reversed second half simultaneously.
4. **Restore** the second half to its original order before returning.

### Why not use an array?

An array approach copies all values into a new array and compares index `i` with index `n-1-i`. It is simpler to read but uses **O(n) extra space**. For large health datasets (e.g., continuous ECG readings), the linked-list approach's **O(1) space** is significantly more memory-efficient.

| Approach | Time | Space | Notes |
|----------|------|-------|-------|
| Array copy | O(n) | O(n) | Simple, but allocates a new array |
| Slow/fast + reverse | O(n) | O(1) | Optimal; mutates list temporarily |

---

## Flowchart

```mermaid
flowchart TD
    A([Start]) --> B{head == null\nor single node?}
    B -- Yes --> C([Return true])
    B -- No --> D[Find middle with\nslow/fast pointers]
    D --> E[Reverse second half\nin place]
    E --> F[Compare left half\nand reversed right half]
    F --> G{All values\nmatch?}
    G -- Yes --> H[isSymmetric = true]
    G -- No --> I[isSymmetric = false]
    H --> J[Restore list\nre-reverse second half]
    I --> J
    J --> K([Return isSymmetric])
```

---

## File Structure

```
health-record-symmetry-checker/
├── src/
│   ├── ListNode.js                    # Node class definition
│   ├── isHealthRecordSymmetric.js     # Core algorithm
│   └── helpers.js                    # buildList / listToArray utilities
├── tests/
│   └── isHealthRecordSymmetric.test.js
├── README.md
├── package.json
└── .gitignore
```

---

## How to Install and Run Tests

```bash
# 1. Clone the repository
git clone https://github.com/yisakor-mirany/health-record-symmetry-checker.git
cd health-record-symmetry-checker

# 2. Install dependencies
npm install

# 3. Run the test suite
npm test
```

Expected output:

```
PASS tests/isHealthRecordSymmetric.test.js
  Normal cases
    ✓ [1, 2, 3, 2, 1] is symmetric (odd length palindrome)
    ✓ [1, 2, 2, 1] is symmetric (even length palindrome)
    ✓ [80, 90, 100, 90, 80] is symmetric (health metric readings)
    ✓ [1, 2, 3] is NOT symmetric
    ✓ [1, 2] (two different nodes) is NOT symmetric
  Edge cases
    ✓ empty list (null) is symmetric
    ✓ single node is symmetric
    ✓ [5, 5] (two identical nodes) is symmetric
    ✓ [1, 2, 3, 4] (even length, non-palindrome) is NOT symmetric
  List integrity after check
    ✓ original list is restored after a symmetric check
    ✓ original list is restored after a non-symmetric check

Test Suites: 1 passed, 1 total
Tests:       11 passed, 11 total
```

---

## Complexity

| Metric | Value |
|--------|-------|
| **Time complexity** | O(n) — each node is visited a constant number of times |
| **Space complexity** | O(1) — no auxiliary data structures; only a few pointers |

### Trade-off: Array Approach vs. Optimised Linked-List Approach

The **array approach** is the most intuitive: collect all values into an array, then compare element `i` with element `n-1-i`. It runs in O(n) time but requires **O(n) additional space** for the copied array. For small datasets this is perfectly acceptable.

The **slow/fast pointer + reversal approach** achieves the same O(n) time bound while using only **O(1) extra space**. The cost is increased code complexity — the reversal step must be understood and the restoration step must not be forgotten. In a memory-constrained environment (e.g., an embedded health-monitoring device) or when dealing with very large record histories, the O(1) approach is clearly preferable. In a web API with limited payload sizes, either is fine and readability may win out.

---

## Video Submission Checklist

- [ ] Introduce yourself and the problem statement
- [ ] Walk through the clarifying questions and your assumptions
- [ ] Explain the slow/fast pointer technique and why it finds the midpoint
- [ ] Trace through the reversal step on a small example (e.g., `[1, 2, 3, 2, 1]`)
- [ ] Explain the comparison loop and the restoration step
- [ ] State the time and space complexity and justify both
- [ ] Describe the trade-off between the array approach and the optimised approach
- [ ] Run `npm test` live and confirm all tests pass
- [ ] Mention at least two edge cases (empty list, single node) and why they are handled
