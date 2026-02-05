class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getFinalPrice(taxRate) {
        return this.price + this.price * taxRate;
    }

    showInfo() {
        console.log(`${this.name} - Price: ${this.price}`);
    }
}

module.exports = Product;
