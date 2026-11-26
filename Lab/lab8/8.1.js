const iterate = (object, callback) => {
  if (typeof callback !== 'function') {
    throw new TypeError('iterate: callback must be a function');
  }
  for (const key of Object.keys(object)) {
    callback(key, object[key], object);
  }
};
const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
  console.log({ key, value });
});
iterate(obj, (key, value, object) => {
  console.log(object === obj); 
});