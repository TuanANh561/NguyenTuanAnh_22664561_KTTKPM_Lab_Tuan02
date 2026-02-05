const Product = require("./Product");

class Laptop extends Product {
    constructor() {
        super("Generic Laptop", 1500);
    }

    showInfo() {
        console.log(`Laptop: ${this.name} - $${this.price}`);
    }
}

module.exports = Laptop;
