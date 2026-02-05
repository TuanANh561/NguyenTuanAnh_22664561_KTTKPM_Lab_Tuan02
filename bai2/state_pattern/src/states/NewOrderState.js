const OrderState = require("./OrderState");

class NewOrderState extends OrderState {
    handle(order) {
        console.log("Checking order information...");
        order.setState(order.processingState);
    }
}

module.exports = NewOrderState;