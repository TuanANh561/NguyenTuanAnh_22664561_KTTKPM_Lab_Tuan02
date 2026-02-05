class TaxCalculator {
    constructor(strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    calculateTax(product) {
        return this.strategy.calculate(product.price);
    }
}

module.exports = TaxCalculator;
