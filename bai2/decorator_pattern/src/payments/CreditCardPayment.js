const Payment = require("./Payment");

class CreditCardPayment extends Payment {
    pay(amount) {
        console.log(`Paid $${amount} using Credit Card`);
        return amount;
    }
}

module.exports = CreditCardPayment;