const NewOrderState = require("./src/states/NewOrderState");
const ProcessingState = require("./src/states/ProcessingState");
const DeliveredState = require("./src/states/DeliveredState");
const CancelledState = require("./src/states/CancelledState");

class Order {
    constructor() {
        this.newState = new NewOrderState();
        this.processingState = new ProcessingState();
        this.deliveredState = new DeliveredState();
        this.cancelledState = new CancelledState();

        this.currentState = this.newState;
    }

    setState(state) {
        this.currentState = state;
    }

    process() {
        this.currentState.handle(this);
    }

    cancel() {
        this.setState(this.cancelledState);
        this.currentState.handle(this);
    }
}

module.exports = Order;