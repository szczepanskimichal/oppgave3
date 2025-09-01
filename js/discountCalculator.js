// Import all discount calculation functions
import { percentDiscount } from './percentDiscount.js';
import { fixedDiscount } from './fixedDiscount.js';
import { percentDiscountWithMax } from './percentDiscountWithMax.js';

// This function chooses which discount function to use based on user selection
// price: the original price
// selectedDiscount: string, which discount type is selected
// Returns the new price after discount
export function calculateDiscount(price, selectedDiscount) {
    switch (selectedDiscount) {
        case 'percentDiscount':
            // 20% discount
            return percentDiscount(price);
        case 'fixedDiscount':
            // Fixed 50kr discount
            return fixedDiscount(price);
        case 'percentDiscountWithMax':
            // 40% discount, but max 100kr
            return percentDiscountWithMax(price);
        default:
            // If no valid discount type, return original price
            return price;
    }
}
