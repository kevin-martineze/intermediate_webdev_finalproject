const { calculate } = require("../script.js");

describe("Interest Rate Calculator", () => {
  let elements;

  // Fake DOM inputs so calculate() can run in Node
  const setInputs = (principal, rate, time) => {
    elements = {
      principal: { value: principal },
      rate: { value: rate },
      time: { value: time },
      result: { innerHTML: "" },
    };
    global.document = { getElementById: (id) => elements[id] };
  };

  afterEach(() => {
    delete global.document;
  });

  it("should calculate the simple interest and total amount correctly", () => {
    setInputs("1000", "5", "2");
    calculate();
    expect(elements.result.innerHTML).toContain("Principal Amount: <span>1000.00</span>");
    expect(elements.result.innerHTML).toContain("Total Interest: <span>100.00</span>");
    expect(elements.result.innerHTML).toContain("Total Amount: <span>1100.00</span>");
  });

  it("should convert string inputs to numbers without throwing a TypeError", () => {
    setInputs("2500.50", "4", "3");
    expect(() => calculate()).not.toThrowError(TypeError);
    expect(elements.result.innerHTML).toContain("Total Interest: <span>300.06</span>");
    expect(elements.result.innerHTML).toContain("Total Amount: <span>2800.56</span>");
  });
});
