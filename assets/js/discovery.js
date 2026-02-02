// NewZone — Backend Discovery Module

window.NewZoneDiscovery = {

    ports: [3000,3001,3002,3003,3004,3005,3006,3007,3008,3009],

    async check(port) {
        try {
            const res = await fetch(`http://127.0.0.1:${port}/health`, {
                method: "GET",
                headers: { "Accept": "application/json" }
            });

            if (!res.ok) return null;

            const data = await res.json();
            return {
                port,
                ok: true,
                data
            };

        } catch (e) {
            return {
                port,
                ok: false,
                data: null
            };
        }
    },

    async scan() {
        const container = document.getElementById("services-list");
        if (!container) return;

        container.innerHTML = "Scanning...";

        const results = [];

        for (const port of this.ports) {
            const status = await this.check(port);
            results.push(status);
        }

        // Render results
        let html = "";
        for (const r of results) {
            if (r.ok) {
                html += `<div>🟢 ${r.port} — ${r.data.service || "service"}</div>`;
            } else {
                html += `<div>🔴 ${r.port}</div>`;
            }
        }

        container.innerHTML = html;

        // Update service selector for Test Console
        const select = document.getElementById("service-select");
        if (select) {
            select.innerHTML = "";
            results
                .filter(r => r.ok)
                .forEach(r => {
                    const opt = document.createElement("option");
                    opt.value = r.port;
                    opt.textContent = `${r.port} — ${r.data.service || "service"}`;
                    select.appendChild(opt);
                });
        }
    },

    async sendRequest() {
        const select = document.getElementById("service-select");
        const endpoint = document.getElementById("endpoint-input");
        const output = document.getElementById("console-output");

        if (!select || !endpoint || !output) return;

        const port = select.value;
        const path = endpoint.value.trim();

        if (!port || !path) {
            output.textContent = "Missing port or endpoint";
            return;
        }

        const url = `http://127.0.0.1:${port}${path}`;

        try {
            const res = await fetch(url, {
                method: "GET",
                headers: { "Accept": "application/json" }
            });

            const text = await res.text();
            output.textContent = text;

        } catch (e) {
            output.textContent = "Request failed: " + e.message;
        }
    }

};