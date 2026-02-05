const BrandFactory = require("./BrandFactory");
const Product = require("../products/Product");

class AppleFactory extends BrandFactory {
    createPhone() {
        return new Product("iPhone 15", 1200);
    }

    createLaptop() {
        return new Product("MacBook Pro M3", 2500);
    }
}

module.exports = AppleFactory;
