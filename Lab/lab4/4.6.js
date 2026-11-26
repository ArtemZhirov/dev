function max(matrix) {
  let result = -Infinity;
  for (const row of matrix) {
    for (const num of row) {
      if (num > result) {
        result = num;
      }
    }
  }
  return result;
}
console.log(max([[-5, -2], [-9, -1]]));