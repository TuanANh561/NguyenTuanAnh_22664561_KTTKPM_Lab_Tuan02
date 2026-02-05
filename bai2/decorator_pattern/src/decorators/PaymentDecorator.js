const Payment = require("../payments/Payment");

class PaymentDecorator extends Payment {
    constructor(payment) {
        super();
        this.payment = payment;
    }

    pay(amount) {
        return this.payment.pay(amount);
    }
}

module.exports = PaymentDecorator;