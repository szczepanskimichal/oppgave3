export class DiscountCalculator {
    constructor(root) {
        this.root = root;

        // Tworzymy elementy
        const title = document.createElement("h1");
        title.textContent = "Rabatt Kalkulator";

        const priceLabel = document.createElement("label");
        priceLabel.textContent = "Pris:";
        this.priceInput = document.createElement("input");
        this.priceInput.type = "number";
        this.priceInput.placeholder = "Skriv inn pris";
        priceLabel.appendChild(this.priceInput);

        const discountLabel = document.createElement("label");
        discountLabel.textContent = "Velg rabattype:";
        this.discountSelect = document.createElement("select");

        const options = [
            { value: "percentDiscount", text: "20 % rabatt" },
            { value: "fixedDiscount", text: "50 kr rabatt" },
            { value: "percentDiscountWithMax", text: "40 % rabatt, men maks. rabatt 100 kr" }
        ];

        options.forEach(opt => {
            const option = document.createElement("option");
            option.value = opt.value;
            option.textContent = opt.text;
            this.discountSelect.appendChild(option);
        });
        discountLabel.appendChild(this.discountSelect);

        this.button = document.createElement("button");
        this.button.textContent = "Beregn pris";

        this.result = document.createElement("h2");
        this.result.textContent = "Ny pris: -";

        // Dodajemy do root
        this.root.append(
            title,
            priceLabel,
            discountLabel,
            this.button,
            this.result
        );

        // Mapy rabatowe
        this.discounts = {
            percentDiscount: price => price * 0.8,
            fixedDiscount: price => Math.max(0, price - 50),
            percentDiscountWithMax: price => {
                const discounted = price * 0.6;
                const maxDiscount = price - 100;
                return Math.max(discounted, maxDiscount);
            }
        };

        this.button.addEventListener("click", () => this.calculate());
    }

    calculate() {
        const price = parseFloat(this.priceInput.value);

        if (isNaN(price) || price < 0) {
            alert("Vennligst skriv inn en gyldig pris.");
            return;
        }

        const discountType = this.discountSelect.value;
        const newPrice = this.discounts[discountType](price);

        this.result.textContent = `Ny pris: ${newPrice.toFixed(2)} kr`;
    }
}
