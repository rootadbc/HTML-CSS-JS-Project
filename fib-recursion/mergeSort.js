// Merge Sort
// Two jobs: cut the list in half, then merge sorted halves.

// MERGE SORT: splits the array, then merges the sorted pieces.
function mergeSort(arr) {
  // Base case: a list with 0 or 1 item is already sorted.
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  
  // the left side and discarded the right side.
  return merge(left, right);
}

// MERGE: combines two already-sorted arrays into one sorted array.
function merge(left, right) {
  // FIX 2: name this "result" because that is what you push into.
  // Your version declared "sorted" but pushed into "result".
  const result = [];
  let i = 0;
  let j = 0;

  // Compare the front items and take the smaller one each time.
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  // Add whatever is left over from the side that did not run out.
  return result.concat(left.slice(i)).concat(right.slice(j));
}

// Test area
console.log(mergeSort([])); // []
console.log(mergeSort([73])); // [73]
console.log(mergeSort([1, 2, 3, 4, 5])); // [1, 2, 3, 4, 5]
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])); // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(mergeSort([105, 79, 100, 110])); // [79, 100, 105, 110]
