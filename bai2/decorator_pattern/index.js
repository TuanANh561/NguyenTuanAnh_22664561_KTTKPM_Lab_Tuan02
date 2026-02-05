const CreditCardPayment = require("./src/payments/CreditCardPayment");
const PaypalPayment = require("./src/payments/PaypalPayment");

const DiscountDecorator = require("./src/decorators/DiscountDecorator");
const TaxDecorator = require("./src/decorators/TaxDecorator");
const ServiceFeeDecorator = require("./src/decorators/ServiceFeeDecorator");

console.log("=== Payment 1 ===");
let payment1 = new CreditCardPayment();
payment1 = new DiscountDecorator(payment1);
payment1 = new TaxDecorator(payment1);
payment1.pay(100);

console.log("\n=== Payment 2 ===");
let payment2 = new PaypalPayment();
payment2 = new ServiceFeeDecorator(payment2);
payment2.pay(50);
