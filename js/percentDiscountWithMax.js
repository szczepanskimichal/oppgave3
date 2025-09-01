// Returns the price after a 40% discount, but the discount cannot exceed 100 kr
// price: the original price
export function percentDiscountWithMax(price) {
	// Math.max ensures the discount does not exceed 100 kr
	return Math.max(price * 0.6, price - 100);
}
