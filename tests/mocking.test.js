import {
  it,
  vi,
  expect,
  describe,
  beforeAll,
  afterAll,
  beforeEach,
} from "vitest";
import {
  getDiscount,
  getPriceInCurrency,
  getShippingInfo,
  isOnline,
  login,
  renderPage,
  signUp,
  submitOrder,
} from "../src/mocking";
import { getExchangeRate } from "../src/libs/currency";
import { getShippingQuote } from "../src/libs/shipping";
import { trackPageView } from "../src/libs/analytics";
import { charge } from "../src/libs/payment";
import { sendEmail } from "../src/libs/email";
import security from "../src/libs/security";

vi.mock("../src/libs/currency.js");
vi.mock("../src/libs/shipping.js");
vi.mock("../src/libs/analytics.js");
vi.mock("../src/libs/payment.js");
vi.mock("../src/libs/email.js", async (imported) => {
  const originalMod = await imported();
  return {
    ...originalMod,
    sendEmail: vi.fn(),
  };
});

describe("test suite", () => {
  it("test case1", () => {
    const greet = vi.fn();
    greet.mockReturnValue("Hello");
    console.log(greet());
  });

  it("test case2", () => {
    const greet = vi.fn();
    greet.mockResolvedValue("Hello Promise");
    greet().then((res) => {
      console.log(res);
    });
  });

  it("test case3", () => {
    const greet = vi.fn();
    greet.mockImplementation((name) => `Hello ${name}`);
    console.log(greet("Berfin"));
    expect(greet).toHaveBeenCalled();
    expect(greet).toHaveBeenCalledWith("Berfin");
    expect(greet).toHaveBeenCalledOnce("Berfin");
  });
});

describe("sendMessage", () => {
  it("should send message", () => {
    const sendMsg = vi.fn();
    sendMsg.mockReturnValue("ok");
    sendMsg();
    expect(sendMsg).toHaveBeenCalled();
    expect(sendMsg).toHaveReturnedWith("ok");
  });
});

describe("sendMessage", () => {
  it("should send message", () => {
    const sendMsg = vi.fn();
    sendMsg.mockReturnValue("ok");
    const res = sendMsg();
    expect(sendMsg).toHaveBeenCalled();
    expect(res).toBe("ok");
  });
});

describe("getPriceInCurrency", () => {
  it("should return price in given curr", () => {
    vi.mocked(getExchangeRate).mockReturnValue(1.5);

    const price = getPriceInCurrency(20, "AUD");
    expect(price).toBe(30);
  });
});

describe("getShippingInfo", () => {
  it("should return unavilable if quote is falsy", () => {
    vi.mocked(getShippingQuote).mockReturnValue(undefined);

    const res = getShippingInfo("London");
    expect(res).toMatch(/unavailable/i);
  });

  it("should return shipping info if quote is fetched", () => {
    vi.mocked(getShippingQuote).mockReturnValue({
      cost: 10 * 3.5,
      estimatedDays: 2,
    });

    const res = getShippingInfo("Spain");
    expect(res).toMatch("$35");
    expect(res).toMatch(/2 days/i);
    expect(res).toMatch(/\$35 \(2 days\)/i);
  });
});

describe("renderPage", () => {
  it("should return correct content", async () => {
    const res = await renderPage();

    expect(res).toMatch(/content/i);
  });

  it("should call analytics", async () => {
    await renderPage();
    expect(trackPageView).toHaveBeenCalledWith("/home");
  });
});

/* order: {
totalAmount: 56,
}

credirCard: {
creditCardNumber: 123456789,
}

 */

describe("submitOrder", () => {
  describe("when payment success", () => {
    let res;
    beforeEach(async () => {
      vi.mocked(charge).mockResolvedValue({ status: "success" });

      res = await submitOrder(
        { totalAmount: 56 },
        { creditCardNumber: 123456789 }
      );
    });

    it("should call payment", async () => {
      expect(charge).toHaveBeenCalledWith({ creditCardNumber: 123456789 }, 56);
    });

    it("should return an obj containing success true if action is successful", async () => {
      // expect(res.success).toBeTruthy();
      expect(res).toEqual({ success: true });
    });
  });

  describe("when payment fails", () => {
    it("should return an obj containing success false an error msg if action fails", async () => {
      vi.mocked(charge).mockResolvedValue({ status: "failed" });
      const res = await submitOrder(
        { totalAmount: 56 },
        { creditCardNumber: 123456789 }
      );
      /* expect(res.success).toBeFalsy();
      expect(res.error).toMatch(/error/i); */
      expect(res).toEqual({ success: false, error: "payment_error" });
    });
  });
});

describe("signUp", () => {
  const email = "berfin@domain.com";

  it("should return false if email is not valid", async () => {
    const res = await signUp("b");
    expect(res).toBe(false);
  });

  it("should return true if email is valid", async () => {
    const res = await signUp(email);
    expect(res).toBe(true);
  });

  it("should send a welcome msg if email is valid", async () => {
    await signUp(email);
    expect(sendEmail).toHaveBeenCalled();

    const args = vi.mocked(sendEmail).mock.calls[0];
    expect(args[0]).toBe(email);
    expect(args[1]).toMatch(/welcome/i);
  });
});

describe("login", () => {
  it("should send email if login is successful", async () => {
    const email = "berfin@domain.com";
    const spy = vi.spyOn(security, "generateCode");
    await login(email);
    const generatedCode = spy.mock.results[0].value.toString();
    expect(sendEmail).toHaveBeenCalledWith(email, generatedCode);
  });
});

describe("isOnline", () => {
  it("should return true if time is within opening hours", () => {
    vi.setSystemTime("01-01-2025 08:00");
    expect(isOnline()).toBeTruthy();

    vi.setSystemTime("01-01-2025 19:59");
    expect(isOnline()).toBeTruthy();
  });

  it("should return false if time is outside opening hours", () => {
    vi.setSystemTime("01-01-2025 07:00");
    expect(isOnline()).toBeFalsy();

    vi.setSystemTime("01-01-2025 20:01");
    expect(isOnline()).toBeFalsy();
  });
});

describe("getDiscount", () => {
  it("should return .2 if it is ChristmasDay", () => {
    const date = new Date(1998, 11, 25);
    vi.setSystemTime(date);
    expect(getDiscount()).toBe(0.2);

    const date2 = new Date(2025, 11, 25);
    vi.setSystemTime(date2);
    expect(getDiscount()).toBe(0.2);
  });

  it("should return 0 if it is not ChristmasDay", () => {
    const date = new Date(1998, 11, 26);
    vi.setSystemTime(date);
    expect(getDiscount()).toBe(0);

    const date2 = new Date(2025, 12, 25);
    vi.setSystemTime(date2);
    expect(getDiscount()).toBe(0);
  });

});
