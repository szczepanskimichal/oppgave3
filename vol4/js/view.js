// View: funkcja odpowiedzialna za wyświetlanie wyniku na stronie
// newPrice - nowa cena po rabacie
export function showResult(newPrice) {
    // Pobieramy element, w którym pokażemy wynik
    const resultElem = document.getElementById('result');
    // Ustawiamy tekst z nową ceną (zaokrągloną do 2 miejsc po przecinku)
    resultElem.textContent = `Ny pris: ${newPrice.toFixed(2)} kr`;
}
