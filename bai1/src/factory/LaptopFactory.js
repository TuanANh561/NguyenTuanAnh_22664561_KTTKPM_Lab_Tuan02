const ProductFactory = require("./ProductFactory");
const Laptop = require("../products/Laptop");

class LaptopFactory extends ProductFactory {
    createProduct() {
        return new Laptop();
    }
}

module.exports = LaptopFactory;
