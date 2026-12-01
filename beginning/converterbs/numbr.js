function Conversion(number, base) {
  let i = number
  while (i > 0) {
    console.log(i)
    i = Math.floor(i / base);
  }
};

Conversion(10, 2)

// console.log("hello world");
