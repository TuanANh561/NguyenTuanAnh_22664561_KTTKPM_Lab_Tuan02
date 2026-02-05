const Product = require("./Product");

class Phone extends Product {
    constructor() {
        super("Generic Phone", 800);
    }

    showInfo() {
        console.log(`Phone: ${this.name} - $${this.price}`);
    }
}

module.exports = Phone;
