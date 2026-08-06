
function countReverse(num) {
 
  if (num < 0) {
    return;
  }

  console.log(num);

  countReverse(num - 2);
}

countReverse(100);
