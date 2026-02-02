// NewZone — Services Metadata Module

window.NewZoneServices = {

    // Default ports for NewZone microservices
    ports: [
        3000, 3001, 3002, 3003, 3004,
        3005, 3006, 3007, 3008, 3009
    ],

    // Known services (will be filled dynamically later)
    registry: {
        // Example structure:
        // 3000: { name: "identity", version: "1.0.0" },
        // 3001: { name: "p2p", version: "1.0.0" },
    },

    // Register service metadata
    register(port, info) {
        this.registry[port] = info;
    },

    // Get service info by port
    get(port) {
        return this.registry[port] || null;
    },

    // List all registered services
    list() {
        return Object.entries(this.registry).map(([port, info]) => ({
            port,
            ...info
        }));
    }

};