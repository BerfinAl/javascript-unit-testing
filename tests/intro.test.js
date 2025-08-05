import { describe, it, expect } from "vitest";
import { factorial, fizzBuzz, max} from "../src/intro.js";

describe("max", () => {
  it("returns first arg if it's greater than second", () => {
    expect(max(5, 3)).toBe(5);
  });
  it("returns second arg if it's greater than first", () => {       
    expect(max(2, 4)).toBe(4);
  });
  it("returns first arg if both are equal", () => {
    expect(max(3, 3)).toBe(3);
  });
})

describe("fizzbuzz", () => {
  it("should return fizzbuzz if it's divisible by 3 and 5", () => {
    expect(fizzBuzz(15)).toBe("FizzBuzz");
  });
  it("should return fizz if it's divisible only by 3", () => {
    expect(fizzBuzz(9)).toBe("Fizz");
  });
  it("should return fizz if it's divisible only by 5", () => {
    expect(fizzBuzz(10)).toBe("Buzz");
  });
  it("should return number if it's not divisible by 3 nor 5", () => {
    expect(fizzBuzz(14)).toBe("14");
  });
}); 

describe("factorial", () => {
  it("should return NaN if arg is not number", () => {
    expect(factorial("h")).toBe(NaN);
  });
  it("should return 1 if arg is 0", () => {
    expect(factorial(0)).toBe(1);
  });
  it("should return 1 if arg is 1", () => {
    expect(factorial(1)).toBe(1);
  });
  it("should return 2 if arg is 2", () => {
    expect(factorial(2)).toBe(2);
  });
  it("should return 120 if arg is 5", () => {
    expect(factorial(5)).toBe(120);
  });
  it("should return 720 if arg is 6", () => {
    expect(factorial(6)).toBe(720);
  });
  it("should return undefined if arg is negative", () => {
    expect(factorial(-6)).toBeUndefined()
  });
});
