// NewZone — Secure Storage (minimal placeholder)

window.NewZoneStorage = {

    key: "newzone-seed",

    save(seedHex) {
        try {
            localStorage.setItem(this.key, seedHex);
            if (window.NewZoneUI) {
                NewZoneUI.toast("Seed saved", "success");
            }
        } catch (e) {
            console.error("Storage error:", e);
            if (window.NewZoneUI) {
                NewZoneUI.toast("Storage error", "error");
            }
        }
    },

    load() {
        try {
            const seed = localStorage.getItem(this.key);
            if (seed) {
                console.log("Loaded seed from storage:", seed);
                return seed;
            }
            return null;
        } catch (e) {
            console.error("Storage error:", e);
            return null;
        }
    },

    clear() {
        try {
            localStorage.removeItem(this.key);
            if (window.NewZoneUI) {
                NewZoneUI.toast("Seed cleared", "info");
            }
        } catch (e) {
            console.error("Storage error:", e);
        }
    }

};