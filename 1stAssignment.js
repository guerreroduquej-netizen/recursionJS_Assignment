 function countevens(start, limit) {
  if (start > limit) {
    return 0;
  }

  let count = 0;
  if (start % 2 === 0) {
    console.log(start + " is even");
    count = 1;
  }

  return count + countevens(start + 1, limit);
}

let totalCount = countevens(1, 10);
console.log("\nTotal even numbers found: " + totalCount);

