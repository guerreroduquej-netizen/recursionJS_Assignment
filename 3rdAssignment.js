
function fibonacciUpTo(limit, a = 0, b = 1) {
  if (a > limit) {
    return;
  }

  console.log(a);
  fibonacciUpTo(limit, b, a + b);
}

fibonacciUpTo(100);
