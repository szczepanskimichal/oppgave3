import { calculateDiscount } from './discountCalculator.js';

// 1. Find the app container in the HTML
const app = document.getElementById('app');

// 2. Generate the calculator UI as a string and put it inside the app div
app.innerHTML = `
    <h1>Rabatt Kalkulator</h1>
    <label for="price">Pris:</label>
    <input type="number" id="price" placeholder="Skriv inn pris">
    <label for="discountType">Velg rabattype:</label>
    <select id="discountType">
        <option value="percentDiscount">20 % rabatt</option>
        <option value="fixedDiscount">50 kr rabatt</option>
        <option value="percentDiscountWithMax">40% rabatt, men maks. rabatt 100kr</option>
    </select>
    <button id="calcBtn">Beregn pris</button>
    <h2 id="result">Ny pris: -</h2>
`;

// 3. Add an event listener to the button
document.getElementById('calcBtn').addEventListener('click', () => {
    // 4. Get the price from the input field and convert it to a number
    const price = parseFloat(document.getElementById('price').value);
    // 5. Get the selected discount type from the dropdown
    const selectedDiscount = document.getElementById('discountType').value;
    // 6. Check if the price is valid
    if (!price || price < 0) {
        alert('Vennligst skriv inn en gyldig pris.'); // Show alert if price is invalid
        return;
    }
    // 7. Calculate the new price using the selected discount
    const newPrice = calculateDiscount(price, selectedDiscount);
    // 8. Show the result in the result field
    document.getElementById('result').textContent = `Ny pris: ${newPrice.toFixed(2)} kr`;
});
