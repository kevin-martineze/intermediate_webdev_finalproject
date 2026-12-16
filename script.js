const calculate = () => {
  // Read the inputs and convert them to numbers before any calculation
  let p = parseFloat(document.getElementById("principal").value);
  let r = parseFloat(document.getElementById("rate").value);
  let t = parseFloat(document.getElementById("time").value);

  let result = document.getElementById("result");

  // Stop if any input is empty or not a number
  if (isNaN(p) || isNaN(r) || isNaN(t)) {
    result.innerHTML = `<div>Please enter valid numbers in all fields.</div>`;
    return;
  }

  let simpleInterest = (p * r * t) / 100;
  let amount = p + simpleInterest;

  result.innerHTML = `<div>Principal Amount: <span>${p.toFixed(2)}</span></div>
  <div>Total Interest: <span>${simpleInterest.toFixed(2)}</span></div>
  <div>Total Amount: <span>${amount.toFixed(2)}</span></div>`;
};

// Export the function so Jasmine can test it in Node
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculate };
}
