const contract = (fn, ...types) => {
  if (typeof fn !== 'function') {
    throw new TypeError('contract: first argument must be a function');
  }
  if (types.length === 0) {
    throw new TypeError('contract: result type is required');
  }

  const argTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];

  const check = (value, type, label) => {
    const actual = value === null || value === undefined
      ? value
      : value.constructor;
    if (actual !== type) {
      const got = value === null || value === undefined
        ? String(value)
        : value.constructor.name;
      throw new TypeError(`${label}: expected ${type.name}, got ${got}`);
    }
  };

  return (...args) => {
    argTypes.forEach((type, i) => check(args[i], type, `Argument ${i}`));
    const result = fn(...args);
    check(result, resultType, 'Result');
    return result;
  };
};
const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.dir(addNumbers(2, 3)); 

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.dir(concatStrings('Hello ', 'world!')); 

try {
  addNumbers(2, '3');
} catch (e) {
  console.log(e instanceof TypeError, e.message);
}

try {
  contract(add, Number, Number, String)(2, 3);
} catch (e) {
  console.log(e.message); 
}