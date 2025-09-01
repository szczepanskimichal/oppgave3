// Model: logika biznesowa (np. obliczanie zniżek)
// Model: tylko liczy rabat
export function calculateDiscount(type, value, max, price) {
    switch(type) {
        case 'fixed':
            return Math.max(0, price - value);
        case 'percent':
            return Math.max(0, price * (1 - value / 100));
        case 'percentWithMax':
            const discount = price * (value / 100);
            return Math.max(0, price - Math.min(discount, max));
        default:
            return price;
    }
}
