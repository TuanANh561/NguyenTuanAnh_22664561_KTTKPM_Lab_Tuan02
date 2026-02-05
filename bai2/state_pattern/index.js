const Order = require("./Order");

const order = new Order();

console.log("=== ORDER FLOW ===");
order.process(); // New -> Processing
order.process(); // Processing -> Delivered
order.process(); // Delivered

console.log("\n=== CANCEL ORDER ===");
const order2 = new Order();
order2.cancel();
