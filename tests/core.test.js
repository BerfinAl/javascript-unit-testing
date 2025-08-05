// returns an arr that is not empty , in arr each obj has two properties code string discount a num between 0 1

import { describe, it, expect, beforeEach, beforeAll } from "vitest";
import {
  calculateDiscount,
  canDrive,
  fetchData,
  getCoupons,
  isPriceInRange,
  isValidUsername,
  Stack,
  validateUserInput,
} from "../src/core";

describe("getCoupons", () => {
  it("returns an arr", () => {
    expect(Array.isArray(getCoupons())).toBeTruthy();
  });

  it("returns an arr that is not empty", () => {
    expect(getCoupons().length).toBeGreaterThan(0);
  });

  it("in arr each obj has code prop typeof string", () => {
    const res = getCoupons();
    res.forEach((r) => {
      expect(r).toHaveProperty("code");
      expect(typeof r.code).toBe("string");
      expect(r.code).toBeTruthy();
    });
  });

  it("in arr each obj has discount prop typeof number", () => {
    const res = getCoupons();
    res.forEach((r) => {
      expect(r).toHaveProperty("discount");
      expect(typeof r.discount).toBe("number");
    });
  });

  it("in arr each obj has discount prop be between 0 and 1", () => {
    const res = getCoupons();
    res.forEach((r) => {
      expect(r.discount).toBeGreaterThan(0);
      expect(r.discount).toBeLessThan(1);
    });
  });
});

describe("calculateDiscount", () => {
  it("should return string containing 'Invalid' if price is not type number or negative", () => {
    expect(calculateDiscount(false, "discountCode")).toMatch(/invalid/i);
    expect(calculateDiscount(-100, "discountCode")).toMatch(/invalid/i);
  });

  it("should return string containing 'Invalid' if disccode is not string", () => {
    expect(calculateDiscount(100, 100)).toMatch(/invalid/i);
  });

  it("should return discounted price", () => {
    expect(calculateDiscount(100, "SAVE10")).toBe(90);
    expect(calculateDiscount(100, "SAVE20")).toBe(80);
    expect(calculateDiscount(100, "SAVE30")).toBe(100);
  });
});

describe("validateUserInput", () => {
  // positive testing
  it('should include "success" if no error ', () => {
    expect(validateUserInput("Berfin", 20)).toMatch(/success/i);
  });

  // negative testing
  it('should include "invalid" if username is not string ', () => {
    expect(validateUserInput(20, 20)).toMatch(/invalid/i);
  });
  it('should include "invalid" if username is less than 3 char ', () => {
    expect(validateUserInput("Be", 20)).toMatch(/invalid/i);
  });

  it('should include "invalid" if age is not number', () => {
    expect(validateUserInput("Berfin", "20")).toMatch(/invalid/i);
  });
  it('should include "invalid" if age is less than 18', () => {
    expect(validateUserInput("Berfin", 16)).toMatch(/invalid/i);
  });

  it('should include "invalid" if both username and age are invalid', () => {
    expect(validateUserInput("Be", 16)).toMatch(/invalid username/i);
    expect(validateUserInput("Be", 16)).toMatch(/invalid age/i);
  });
});

describe("isValidUsername", () => {
  it("should return false if input is not string", () => {
    expect(isValidUsername(null)).toBe(false);
  });

  it("should return true if length is within range", () => {
    expect(isValidUsername("Berfin")).toBe(true);
  });

  it("should return false if length is outside of range", () => {
    expect(isValidUsername("Be")).toBe(false);
    expect(isValidUsername("Be".repeat(256))).toBe(false);
  });

  it("should return true if length is equal to min or max", () => {
    expect(isValidUsername("Berfi")).toBe(true);
    expect(isValidUsername("Ber".repeat(5))).toBe(true);
  });
});

describe("canDrive", () => {
  it("should return true if they can drive", () => {
    expect(canDrive(18, "UK")).toBe(true);
    expect(canDrive(18, "US")).toBe(true);
    expect(canDrive(17, "UK")).toBe(true);
    expect(canDrive(16, "US")).toBe(true);
  });

  it("should return string containing invalid if country code does not exist", () => {
    expect(canDrive(15, "TR")).toMatch(/invalid/i);
  });

  it("should return false if age is outside of range", () => {
    expect(canDrive(15, "UK")).toBe(false);
    expect(canDrive(12, "US")).toBe(false);
  });

  it("should return false if age is not a number", () => {
    expect(canDrive("lala", "UK")).toBe(false);
  });
});

describe("canDriveBetter", () => {
  it.each([
    {
      age: 15,
      countryCode: "US",
      result: false,
    },
    {
      age: 16,
      countryCode: "US",
      result: true,
    },
    {
      age: 17,
      countryCode: "US",
      result: true,
    },
    {
      age: 16,
      countryCode: "UK",
      result: false,
    },
    {
      age: 17,
      countryCode: "UK",
      result: true,
    },
    {
      age: 18,
      countryCode: "UK",
      result: true,
    },
    {
      age: "18",
      countryCode: "UK",
      result: false,
    },
  ])(
    "should return $result if ($age , $countryCode)",
    ({ age, countryCode, result }) => {
      expect(canDrive(age, countryCode)).toBe(result);
    }
  );

  it("should return string containing invalid if country code does not exist", () => {
    expect(canDrive(15, "TR")).toMatch(/invalid/i);
  });
});

describe("isPriceInRangeBetter", () => {
  it.each([
    { scenario: "price < min", price: -10, result: false },
    { scenario: "price = min", price: 0, result: true },
    { scenario: "min < price < max", price: 10, result: true },
    { scenario: "price = max", price: 100, result: true },
    { scenario: "price > max", price: 200, result: false },
  ])("should return $result if $scenario", ({ price, result }) => {
    expect(isPriceInRange(price, 0, 100)).toBe(result);
  });
});

describe("fetchData", () => {
  it("should return an array when successful", async () => {
    const res = await fetchData();
    expect(Array.isArray(res)).toBe(true);
    expect(res.length).toBeGreaterThan(0);
  });

  /*   it("should reject with reason property when failed", async () => {
    await expect(fetchData()).rejects.toHaveProperty("reason");
  }); */
});

describe("Stack1", () => {
  let stackObj;

  beforeEach(() => {
    stackObj = new Stack();
  });

  it("should add a new item to arr when called push", () => {
    stackObj.push(1);
    expect(stackObj.peek()).toBe(1);
    expect(stackObj.size()).toBe(1);
  });

  it("should remove the last item from arr when called pop", () => {
    stackObj.push(1);
    const lastItem = stackObj.peek();
    expect(stackObj.pop()).toBe(lastItem);
    expect(stackObj.size()).toBe(0);
  });

  it("should return the last item of the arr when called peek", () => {
    stackObj.push(4);
    const beforeSize = stackObj.size();
    expect(stackObj.peek()).toBe(4);
    expect(beforeSize).toBe(stackObj.size());
  });

  it("should return true if arr is empty", () => {
    expect(stackObj.isEmpty()).toBe(true);
  });

  it("should return false if arr is not empty", () => {
    stackObj.push(1);
    stackObj.push(2);
    expect(stackObj.isEmpty()).toBe(false);
  });

  it("should return length of the arr when called size", () => {
    expect(stackObj.size()).toBe(0);
    stackObj.push(1);
    stackObj.push(0);
    expect(stackObj.size()).toBe(2);
  });

  it("should empty out the arr when called clear", () => {
    stackObj.push(1);
    stackObj.push(0);
    stackObj.clear();
    expect(stackObj.size()).toBe(0);
  });

  it("push & pop behavior", () => {
    stackObj.push(1);
    stackObj.push(0);
    stackObj.push(3);
    expect(stackObj.size()).toBe(3);
    expect(stackObj.peek()).toBe(3);
    stackObj.pop();
    expect(stackObj.peek()).toBe(0);
    stackObj.pop();
    expect(stackObj.peek()).toBe(1);
    stackObj.pop();
    expect(stackObj.isEmpty()).toBeTruthy();
  });

  it("should be cleared + reusable", () => {
    stackObj.push(1);
    stackObj.push(0);
    stackObj.clear();
    expect(stackObj.isEmpty()).toBeTruthy();
    stackObj.push(52);
    expect(stackObj.size()).toBe(1);
  });
});

describe("Stack", () => {
  let stack;

  beforeEach(() => {
    stack = new Stack();
  });

  describe("when stack is empty", () => {
    it("size is 0 ", () => {
      expect(stack.size()).toBe(0);
    });

    it("isempty returns true", () => {
      expect(stack.isEmpty()).toBeTruthy();
    });

    it("should throw err when tried to pop off the latest item of the stack when stack is empty", () => {
      expect(() => stack.pop()).toThrow(/empty/i);
    });

    it("should throw err when tried to peek at the latest item of the stack when stack is empty", () => {
      expect(() => stack.peek()).toThrow(/empty/i);
    });
  });

  describe("after pushing items", () => {
    beforeEach(() => {
      stack.push(1);
      stack.push(2);
      stack.push(3);
    });

    it("should return false if stack is not empty", () => {
      expect(stack.isEmpty()).toBeFalsy();
    });

    it("should return stack size when not empty", () => {
      expect(stack.size()).toBe(3);
    });

    it("should clear the size when stack is not empty", () => {
      stack.clear();
      expect(stack.size()).toBe(0);
    });

    it("should return the top item", () => {
      expect(stack.peek()).toBe(3);
    });

    it("peek shouldnt modify", () => {
      stack.peek();
      expect(stack.size()).toBe(3);
    });

    it("pops the top item and decreases size", () => {
      expect(stack.pop()).toBe(3);
      expect(stack.size()).toBe(2);
    });

    it("pushes an item and increases size", () => {
      stack.push(4);
      expect(stack.peek()).toBe(4);
      expect(stack.size()).toBe(4);
    });

    it("can be reused after clear", () => {
      stack.push("a");
      stack.clear();
      expect(stack.isEmpty()).toBeTruthy();

      stack.push("b");
      expect(stack.size()).toBe(1);
      expect(stack.peek()).toBe("b");
    });
  });

  describe("LIFO behavior", () => {
    beforeEach(() => {
      stack.push(1);
      stack.push(0);
      stack.push(3);
    });

    it("pops items in reverse order of pushing", () => {
      expect(stack.size()).toBe(3);
      expect(stack.peek()).toBe(3);
      stack.pop();
      expect(stack.peek()).toBe(0);
      stack.pop();
      expect(stack.peek()).toBe(1);
      stack.pop();
      expect(stack.isEmpty()).toBeTruthy();
    });
  });
});
