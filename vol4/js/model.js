// Model: funkcje liczące różne typy rabatów

// Zwraca cenę po 20% rabacie
export function percentDiscount(price) {
    return price * 0.8;
}

// Zwraca cenę po odjęciu 50 kr rabatu
export function fixedDiscount(price) {
    return price - 50;
}

// Zwraca cenę po 40% rabacie, ale maksymalny rabat to 100 kr
export function percentDiscountWithMax(price) {
    // Obliczamy 40% rabatu i porównujemy z 100 kr
    return Math.max(price * 0.6, price - 100);
}
