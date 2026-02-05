const TaxStrategy = require("./TaxStrategy");

class SpecialTaxStrategy extends TaxStrategy {
    calculate(price) {
        return price * 0.15; // 15%
    }
}

module.exports = SpecialTaxStrategy;