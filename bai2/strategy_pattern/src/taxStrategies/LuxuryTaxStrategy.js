const TaxStrategy = require("./TaxStrategy");

class LuxuryTaxStrategy extends TaxStrategy {
    calculate(price) {
        return price * 0.2; // 20%
    }
}

module.exports = LuxuryTaxStrategy;
