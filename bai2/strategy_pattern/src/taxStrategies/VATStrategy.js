const TaxStrategy = require("./TaxStrategy");

class VATStrategy extends TaxStrategy {
    calculate(price) {
        return price * 0.1; // 10%
    }
}

module.exports = VATStrategy;
