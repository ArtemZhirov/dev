function array() {
  const data = [];

  function accessor(i) {
    return data[i];
  }

  accessor.push = function (value) {
    data.push(value);
  };

  accessor.pop = function () {
    return data.pop();
  };

  return accessor;
}

const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); // first
console.log(arr(1)); // second
console.log(arr(2)); // third

console.log(arr.pop()); // third
console.log(arr.pop()); // second
console.log(arr.pop()); // first

console.log(arr.pop()); // undefined