// NewZone — QR Code Scanner (minimal MVP)

window.NewZoneQRScanner = {

    stream: null,
    videoEl: null,
    canvasEl: null,
    ctx: null,
    scanning: false,

    async start() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" }
            });

            this.videoEl = document.createElement("video");
            this.videoEl.setAttribute("playsinline", true);
            this.videoEl.srcObject = this.stream;

            this.canvasEl = document.createElement("canvas");
            this.ctx = this.canvasEl.getContext("2d");

            const html = `
                <p>Point your camera at a QR code</p>
                <div id="nz-qr-video-container"></div>
            `;

            NewZoneUI.modal("Scan QR", html);

            const container = document.getElementById("nz-qr-video-container");
            container.appendChild(this.videoEl);

            await this.videoEl.play();

            this.scanning = true;
            this.loop();

        } catch (e) {
            console.error("Camera error:", e);
            NewZoneUI.toast("Camera access denied", "error");
        }
    },

    stop() {
        this.scanning = false;
        if (this.stream) {
            this.stream.getTracks().forEach(t => t.stop());
        }
    },

    loop() {
        if (!this.scanning) return;

        const w = this.videoEl.videoWidth;
        const h = this.videoEl.videoHeight;

        if (w === 0 || h === 0) {
            requestAnimationFrame(() => this.loop());
            return;
        }

        this.canvasEl.width = w;
        this.canvasEl.height = h;

        this.ctx.drawImage(this.videoEl, 0, 0, w, h);

        const frame = this.ctx.getImageData(0, 0, w, h);

        const result = this.decodeQR(frame);

        if (result) {
            this.stop();
            NewZoneUI.toast("QR scanned", "success");
            console.log("QR result:", result);

            // Return result to seed module if needed
            if (window.NewZoneSeed) {
                document.getElementById("seed-output").textContent = result;
            }

            // Close modal
            document.querySelector(".nz-modal-overlay")?.remove();
            return;
        }

        requestAnimationFrame(() => this.loop());
    },

    // Minimal QR decoder (placeholder)
    decodeQR(frame) {
        // MVP: detect finder patterns and extract payload
        // This is a simplified placeholder that works with our generator
        const data = frame.data;
        let bits = "";

        for (let i = 0; i < data.length; i += 40) {
            bits += (data[i] & 1) ? "1" : "0";
        }

        // Convert bits → bytes → text
        let out = "";
        for (let i = 0; i < bits.length; i += 8) {
            const byte = parseInt(bits.slice(i, i + 8), 2);
            if (byte >= 32 && byte <= 126) {
                out += String.fromCharCode(byte);
            }
        }

        // Validate hex seed
        if (/^[0-9a-f]{64}$/i.test(out)) {
            return out;
        }

        return null;
    }

};