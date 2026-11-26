const difference = (array1, array2) => {
  const exclude = new Set(array2);
  return array1.filter(item => !exclude.has(item));
};
const a1 = [7, -2, 10, 5, 0];
const a2 = [0, 10];
console.log(difference(a1, a2)); 
console.log(difference(['Beijing', 'Kiev'], ['Kiev', 'London', 'Baghdad']));
console.log(a1); 