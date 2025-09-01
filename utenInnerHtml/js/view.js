// View: manipulacja DOM bez innerHTML
// View: tylko pokazuje wynik
export function showResult(result) {
    const resultElem = document.getElementById('result');
    resultElem.textContent = 'Cena po zniżce: ' + result.toFixed(2);
}
