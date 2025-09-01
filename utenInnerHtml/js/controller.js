// Controller: łączy Model i View
// Controller: obsługuje formularz i łączy wszystko
import { calculateDiscount } from './model.js';
import { showResult } from './view.js';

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
