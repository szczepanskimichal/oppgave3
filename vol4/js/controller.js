import { percentDiscount, fixedDiscount, percentDiscountWithMax } from './model.js'; // Importujemy funkcje rabatów
import { showResult } from './view.js'; // Importujemy funkcję wyświetlania wyniku

// Funkcja obsługująca kliknięcie przycisku i całą logikę kalkulacji
function calculateDiscount() {
    // Pobieramy wartość ceny z inputa
    const price = parseFloat(document.getElementById("price").value);
    // Pobieramy wybraną opcję rabatu
    const selectedDiscount = document.getElementById("discountType").value;

    // Sprawdzamy poprawność danych
    if (!price || price < 0) {
        alert("Vennligst skriv inn en gyldig pris.");
        return;
    }

    let newPrice = 0; // Tu zapiszemy nową cenę
    // Wybieramy odpowiednią funkcję rabatu
    if (selectedDiscount === "percentDiscount") {
        newPrice = percentDiscount(price);
    } else if (selectedDiscount === "fixedDiscount") {
        newPrice = fixedDiscount(price);
    } else if (selectedDiscount === "percentDiscountWithMax") {
        newPrice = percentDiscountWithMax(price);
    }
    // Wyświetlamy wynik
    showResult(newPrice);
}

// Po załadowaniu strony dynamicznie dodajemy inputy/select/przycisk jeśli ich nie ma
document.addEventListener('DOMContentLoaded', () => {
    // Dodaj input do ceny jeśli nie istnieje
    if (!document.getElementById('price')) {
        const input = document.createElement('input');
        input.type = 'number';
        input.id = 'price';
        input.placeholder = 'Skriv inn pris';
        document.body.insertBefore(input, document.getElementById('discountType'));
    }
    // Dodaj select do wyboru rabatu jeśli nie istnieje
    if (!document.getElementById('discountType')) {
        const select = document.createElement('select');
        select.id = 'discountType';
        ['percentDiscount','fixedDiscount','percentDiscountWithMax'].forEach(val => {
            const opt = document.createElement('option');
            opt.value = val;
            opt.textContent = val;
            select.appendChild(opt);
        });
        document.body.insertBefore(select, document.getElementById('result'));
    }
    // Dodaj przycisk jeśli nie istnieje
    if (!document.getElementById('calcBtn')) {
        const btn = document.createElement('button');
        btn.id = 'calcBtn';
        btn.textContent = 'Beregn pris';
        document.body.insertBefore(btn, document.getElementById('result'));
    }
    // Podpinamy obsługę kliknięcia do przycisku
    document.getElementById('calcBtn').addEventListener('click', calculateDiscount);
});
