class ProductFactory {
    createProduct() {
        throw new Error("Must override createProduct()");
    }
}

module.exports = ProductFactory;
