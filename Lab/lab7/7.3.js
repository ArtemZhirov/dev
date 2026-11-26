const unique = array => [...new Set(array)];
console.log(unique([2, 1, 1, 3, 2]));        
console.log(unique(['top', 'bottom', 'top', 'left']));    
const src = [1, 1, 2];
const res = unique(src);
console.log(src); 
console.log(res); 