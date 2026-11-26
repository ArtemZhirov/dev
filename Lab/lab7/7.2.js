const removeElements = (array, ...items) => {
  const toRemove = new Set(items);
  let write = 0;
  for (let read = 0; read < array.length; read++) {
    if (!toRemove.has(array[read])) {
      array[write++] = array[read];
    }
  }
  array.length = write;
};
const numbers = [1, 2, 3, 4, 5, 6, 7];
removeElements(numbers, 5, 1, 6);
console.log(numbers); 

const cities = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElements(cities, 'Lima', 'Berlin', 'Kiev');
console.log(cities); 