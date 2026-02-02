// NewZone — Seed Module

window.NewZoneSeed = {

    generate() {
        const seed = crypto.getRandomValues(new Uint8Array(32));

        const hex = Array.from(seed)
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");

        const output = document.getElementById("seed-output");
        if (output) {
            output.textContent = hex;
        }

        console.log("Generated seed:", hex);
        return hex;
    },

    import() {
        const input = prompt("Paste your seed (hex):");
        if (!input) return;

        const cleaned = input.trim().toLowerCase();

        if (!/^[0-9a-f]{64}$/.test(cleaned)) {
            alert("Invalid seed format. Expected 64 hex characters.");
            return;
        }

        const output = document.getElementById("seed-output");
        if (output) {
            output.textContent = cleaned;
        }

        console.log("Imported seed:", cleaned);
        return cleaned;
    }

};