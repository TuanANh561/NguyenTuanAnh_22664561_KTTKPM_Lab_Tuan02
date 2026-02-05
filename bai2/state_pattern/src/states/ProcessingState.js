const OrderState = require("./OrderState");

class ProcessingState extends OrderState {
    handle(order) {
        console.log("Packing and shipping the order...");
        order.setState(order.deliveredState);
    }
}

module.exports = ProcessingState;