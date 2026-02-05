const OrderState = require("./OrderState");

class CancelledState extends OrderState {
    handle(order) {
        console.log("Order cancelled and refund issued.");
    }
}

module.exports = CancelledState;