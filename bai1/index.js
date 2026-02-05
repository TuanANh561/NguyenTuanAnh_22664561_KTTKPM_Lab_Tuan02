const config = require("./src/config/StoreConfig");
const LaptopFactory = require("./src/factory/LaptopFactory");
const AppleFactory = require("./src/brands/AppleFactory");

console.log("=== STORE CONFIG (Singleton) ===");
config.showConfig();

console.log("\n=== FACTORY METHOD ===");
const laptopFactory = new LaptopFactory();
const laptop = laptopFactory.createProduct();
laptop.showInfo();
console.log("Final price with tax:", laptop.getFinalPrice(config.getTaxRate()));

console.log("\n=== ABSTRACT FACTORY ===");
const appleFactory = new AppleFactory();
const iphone = appleFactory.createPhone();
const macbook = appleFactory.createLaptop();

iphone.showInfo();
macbook.showInfo();
console.log("Macbook final price:", macbook.getFinalPrice(config.getTaxRate()));