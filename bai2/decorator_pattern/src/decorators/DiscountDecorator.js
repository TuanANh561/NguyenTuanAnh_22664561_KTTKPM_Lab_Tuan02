const PaymentDecorator = require("./PaymentDecorator");

class DiscountDecorator extends PaymentDecorator {
    pay(amount) {
        const discount = amount * 0.1;
        const finalAmount = amount - discount;
        console.log(`Discount applied: -$${discount}`);
        return super.pay(finalAmount);
    }
}

module.exports = DiscountDecorator;
