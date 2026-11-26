function seq(...fns) {
  return function next(arg) {
    if (typeof arg === 'number') {
      // Число: запускаем накопленные функции справа налево
      return fns.reduceRight((acc, fn) => fn(acc), arg);
    }
    // Функция: добавляем в цепочку и возвращаем новое замыкание
    return seq(...fns, arg);
  };
}

console.log(seq(x => x + 7)(x => x * 2)(5));                       // 17
console.log(seq(x => x * 2)(x => x + 7)(5));                       // 24
console.log(seq(x => x + 1)(x => x * 2)(x => x / 3)(x => x - 4)(7)); // 3