const PaymentDecorator = require("./PaymentDecorator");

class TaxDecorator extends PaymentDecorator {
    pay(amount) {
        const tax = amount * 0.08;
        const finalAmount = amount + tax;
        console.log(`Tax added: +$${tax}`);
        return super.pay(finalAmount);
    }
}

module.exports = TaxDecorator;
