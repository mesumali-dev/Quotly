// <======< Number to Words Converter >======>
const UNITS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function convertHelper(n: number): string {
  if (n === 0) return "";
  if (n < 20) return UNITS[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + UNITS[n % 10] : "");
  if (n < 1000) return UNITS[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " " + convertHelper(n % 100) : "");
  if (n < 1000000) return convertHelper(Math.floor(n / 1000)) + " Thousand" + (n % 1000 !== 0 ? " " + convertHelper(n % 1000) : "");
  if (n < 1000000000) return convertHelper(Math.floor(n / 1000000)) + " Million" + (n % 1000000 !== 0 ? " " + convertHelper(n % 1000000) : "");
  return convertHelper(Math.floor(n / 1000000000)) + " Billion" + (n % 1000000000 !== 0 ? " " + convertHelper(n % 1000000000) : "");
}

export function numberToWords(num: number, currency: string = "AED"): string {
  const curr = (currency || "AED").toUpperCase();
  if (num === 0) return `Zero ${curr} only`;

  const parts = num.toFixed(2).split(".");
  const wholeUnits = parseInt(parts[0], 10);
  const decimalUnits = parseInt(parts[1], 10);

  const fractionalName = curr === "PKR" ? "Paisa" : "Fils";
  let result = convertHelper(wholeUnits).trim() + " " + curr;
  if (decimalUnits > 0) result += " and " + convertHelper(decimalUnits).trim() + " " + fractionalName;
  return result + " Only";
}
