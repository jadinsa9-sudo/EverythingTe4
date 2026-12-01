//run for memory leak problems

let a = 1000;

console.log(sumItAll(a));

function sumItAll(a) {
  let sum = 0;
  sum += a;
  sumItAll(a-1);
};
