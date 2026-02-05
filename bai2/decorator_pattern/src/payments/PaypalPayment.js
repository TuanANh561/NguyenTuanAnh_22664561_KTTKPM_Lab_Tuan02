const Payment = require("./Payment");

class PaypalPayment extends Payment {
    pay(amount) {
        console.log(`Paid $${amount} using PayPal`);
        return amount;
    }
}

module.exports = PaypalPayment;
