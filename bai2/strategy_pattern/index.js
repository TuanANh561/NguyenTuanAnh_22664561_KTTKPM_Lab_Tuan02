const Product = require("./src/Product");
const TaxCalculator = require("./src/TaxCalculator");

const VATStrategy = require("./src/taxStrategies/VATStrategy");
const LuxuryTaxStrategy = require("./src/taxStrategies/LuxuryTaxStrategy");
const SpecialTaxStrategy = require("./src/taxStrategies/SpecialTaxStrategy");

const laptop = new Product("Laptop", 1500);

laptop.showInfo();

const calculator = new TaxCalculator(new VATStrategy());
console.log("VAT Tax:", calculator.calculateTax(laptop));

calculator.setStrategy(new LuxuryTaxStrategy());
console.log("Luxury Tax:", calculator.calculateTax(laptop));

calculator.setStrategy(new SpecialTaxStrategy());
console.log("Special Tax:", calculator.calculateTax(laptop));