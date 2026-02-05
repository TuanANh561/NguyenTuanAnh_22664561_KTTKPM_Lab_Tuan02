const ProductFactory = require("./ProductFactory");
const Phone = require("../products/Phone");

class PhoneFactory extends ProductFactory {
    createProduct() {
        return new Phone();
    }
}

module.exports = PhoneFactory;
