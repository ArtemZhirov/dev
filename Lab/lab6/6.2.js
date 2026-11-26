const compose = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('compose: all arguments must be functions');
    }
  }

  const handlers = { error: [] };

  const f = x => {
    try {
      return fns.reduceRight((acc, fn) => fn(acc), x);
    } catch (e) {
      for (const handler of handlers.error) handler(e);
      return undefined;
    }
  };

  f.on = (event, handler) => {
    if (!handlers[event]) {
      throw new Error(`compose: unknown event "${event}"`);
    }
    if (typeof handler !== 'function') {
      throw new TypeError('compose: handler must be a function');
    }
    handlers[event].push(handler);
    return f; 
  };

  return f;
};
const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f = compose(inc, twice, cube);
console.log(f(5)); 

const bad = compose(
  x => x + 1,
  () => { throw new Error('Something went wrong'); },
  x => x * 2
);

bad.on('error', e => console.log('Caught:', e.message));

console.log(bad(10));