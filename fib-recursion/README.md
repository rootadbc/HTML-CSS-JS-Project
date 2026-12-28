# Recursion Project

A collection of recursive and iterative solutions built for The Odin Project's
Recursion assignment.

## Overview

This project explores recursion through three exercises:

1. Generating the Fibonacci sequence with a loop.
2. Generating the same sequence recursively.
3. Sorting an array with merge sort, a divide-and-conquer algorithm.

The goal is to understand how a function can solve a problem by calling itself
on smaller inputs, and why a base case is essential to stop that process.

## Files

- `fibs.js` — iterative Fibonacci solution.
- `fibsRec.js` — recursive Fibonacci solution.
- `mergeSort.js` — recursive merge sort implementation and tests.

## Functions

### `fibs(n)`

Returns an array containing the first `n` numbers of the Fibonacci sequence.

```javascript
fibs(8);
//[0][1][2][3][5][8][13]
```

### `fibsRec(n)`

Returns the same result as `fibs(n)`, but uses recursion instead of a loop.

```javascript
fibsRec(8);
//[0][1][2][3][5][8][13]
```

### `mergeSort(arr)`

Sorts an array in ascending order using recursive divide-and-conquer.

```javascript
mergeSort();
[0][1][2][3][5][8][13];
//[1][2][3][5][8][13][0]
```

## How to Run

Make sure Node.js is installed, then run any file from the terminal:

```bash
node fibs.js
node fibsRec.js
node mergeSort.js
```

## Test Cases

`mergeSort` was tested against the following cases:

| Input                       | Expected Output             |
| --------------------------- | --------------------------- |
| `[]`                        | `[]`                        |
| `[73]`                      | `[73]`                      |
| `[1, 2, 3, 4, 5]`           | `[1, 2, 3, 4, 5]`           |
| `[3, 2, 1, 13, 8, 5, 0, 1]` | `[0, 1, 1, 2, 3, 5, 8, 13]` |
| `[105, 79, 100, 110]`       | `[79, 100, 105, 110]`       |

## What I Learned

- Every recursive function needs a base case, or it will call itself forever.
- Each recursive call must move closer to that base case.
- Merge sort works by splitting an array until each piece has one item, then
  merging the pieces back together in order.
- Recursion can make certain problems easier to express, but it uses extra
  memory for each call.

## Acknowledgments

Built as part of [The Odin Project](https://www.theodinproject.com/lessons/javascript-recursion) JavaScript
curriculum.
