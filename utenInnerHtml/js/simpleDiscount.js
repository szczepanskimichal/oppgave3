// Prosty przykład: wszystko w jednym pliku, ale z podziałem na funkcje

function calculateDiscount(type, value, max, price) {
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

function showResult(result) {
    const resultElem = document.getElementById('result');
    resultElem.textContent = 'Cena po zniżce: ' + result.toFixed(2);
}

function handleForm(e) {
    e.preventDefault();
    const type = document.getElementById('discountType').value;
    const value = parseFloat(document.getElementById('discountValue').value);
    const max = parseFloat(document.getElementById('discountMax').value) || 0;
    const price = parseFloat(document.getElementById('price').value);
    if (isNaN(price) || isNaN(value)) {
        alert('Wpisz poprawne liczby!');
        return;
    }
    const result = calculateDiscount(type, value, max, price);
    showResult(result);
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('discountForm').addEventListener('submit', handleForm);
});
