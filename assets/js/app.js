// NewZone Frontend — Entry Point

console.log("%cNewZone frontend loaded", "color: #0078ff; font-weight: bold;");

document.addEventListener("DOMContentLoaded", () => {

    //
    // Load seed from storage on startup
    //
    const savedSeed = window.NewZoneStorage?.load();
    if (savedSeed) {
        const out = document.getElementById("seed-output");
        if (out) out.textContent = savedSeed;
    }

    //
    // Seed Center
    //
    const btnGenerateSeed = document.getElementById("generate-seed");
    const btnImportSeed = document.getElementById("import-seed");
    const btnShowQR = document.getElementById("show-seed-qr");
    const btnScanQR = document.getElementById("scan-seed-qr");

    if (btnGenerateSeed) {
        btnGenerateSeed.onclick = () => {
            if (window.NewZoneSeed?.generate) {
                const seed = NewZoneSeed.generate();
                window.NewZoneStorage?.save(seed);
            } else {
                console.warn("Seed module not loaded");
            }
        };
    }

    if (btnImportSeed) {
        btnImportSeed.onclick = () => {
            if (window.NewZoneSeed?.import) {
                const seed = NewZoneSeed.import();
                if (seed) window.NewZoneStorage?.save(seed);
            } else {
                console.warn("Seed module not loaded");
            }
        };
    }

    if (btnShowQR) {
        btnShowQR.onclick = () => {
            const seed = document.getElementById("seed-output")?.textContent.trim();
            if (seed) {
                window.NewZoneQR?.show(seed);
            } else {
                window.NewZoneUI?.toast("No seed to show", "error");
            }
        };
    }

    if (btnScanQR) {
        btnScanQR.onclick = () => {
            if (window.NewZoneQRScanner?.start) {
                NewZoneQRScanner.start();
            } else {
                console.warn("QR scanner module not loaded");
            }
        };
    }

    //
    // Backend Discovery
    //
    const btnScan = document.getElementById("scan-backend");
    if (btnScan) {
        btnScan.onclick = () => {
            if (window.NewZoneDiscovery?.scan) {
                NewZoneDiscovery.scan();
            } else {
                console.warn("Discovery module not loaded");
            }
        };
    }

    //
    // Test Console
    //
    const btnSend = document.getElementById("send-request");
    if (btnSend) {
        btnSend.onclick = () => {
            if (window.NewZoneDiscovery?.sendRequest) {
                NewZoneDiscovery.sendRequest();
            } else {
                console.warn("Discovery module not loaded");
            }
        };
    }

});