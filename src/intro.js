// Lesson: Writing your first tests
export function max(a, b) {
  if (a > b) return a;
  else if (b > a) return b;
  return a;
}

// Exercise
export function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return n.toString();
}

export function factorial(n) {
  if (isNaN(n)) return NaN;
  if (n === 0 || n === 1) return 1;
  if (n > 1) {
    let result = 1;
     for (let i = n; (i > 1); i--) {
      result = result * i;
      console.log(result)
    } 
    return result;
  }
}

