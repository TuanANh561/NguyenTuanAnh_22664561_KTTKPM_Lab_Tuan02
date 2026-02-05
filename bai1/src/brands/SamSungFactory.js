const BrandFactory = require("./BrandFactory");
const Product = require("../products/Product");

class SamsungFactory extends BrandFactory {
    createPhone() {
        return new Product("Samsung Galaxy S24", 1100);
    }

    createLaptop() {
        return new Product("Samsung Galaxy Book 4", 1800);
    }
}

module.exports = SamsungFactory;