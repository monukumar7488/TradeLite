// Format plain Indian number with up to 2 decimal places (e.g. 1,00,000.00)
export function formatAmount(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// Format currency in INR (e.g. ₹1,00,000.00)
export function formatCurrency(value) {
  return `₹${formatAmount(value)}`;
}
