class StoreConfig {
    constructor() {
        if (StoreConfig.instance) {
            return StoreConfig.instance;
        }

        this.storeName = "Tech Store";
        this.currency = "VND";
        this.taxRate = 0.1;

        StoreConfig.instance = this;
    }

    getTaxRate() {
        return this.taxRate;
    }

    showConfig() {
        console.log(`Store: ${this.storeName}`);
        console.log(`Currency: ${this.currency}`);
        console.log(`Default Tax Rate: ${this.taxRate * 100}%`);
    }
}

module.exports = new StoreConfig();