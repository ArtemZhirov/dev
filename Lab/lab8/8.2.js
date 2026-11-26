const store = value => () => value;
const read = store(5);
console.log(read()); 

const readObj = store({ a: 1 });
console.log(readObj() === readObj()); 

const a = store('first');
const b = store('second');
console.log(a(), b()); 