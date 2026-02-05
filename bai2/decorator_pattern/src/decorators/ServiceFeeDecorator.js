const PaymentDecorator = require("./PaymentDecorator");

class ServiceFeeDecorator extends PaymentDecorator {
    pay(amount) {
        const fee = 5;
        const finalAmount = amount + fee;
        console.log(`Service fee: +$${fee}`);
        return super.pay(finalAmount);
    }
}

module.exports = ServiceFeeDecorator;
