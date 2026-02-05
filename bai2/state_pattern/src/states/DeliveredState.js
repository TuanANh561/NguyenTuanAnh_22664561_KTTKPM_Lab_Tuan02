const OrderState = require("./OrderState");

class DeliveredState extends OrderState {
    handle(order) {
        console.log("Order delivered successfully!");
    }
}

module.exports = DeliveredState;