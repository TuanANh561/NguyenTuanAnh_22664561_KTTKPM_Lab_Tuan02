class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    showInfo() {
        console.log(`${this.name} - Base Price: $${this.price}`);
    }
}

module.exports = Product;
