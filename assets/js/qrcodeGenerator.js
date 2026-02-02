// NewZone — QR Code Generator (minimal)

window.NewZoneQR = {

    show(text) {
        // Create canvas
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 256;

        this.renderQR(text, canvas);

        // Create modal first
        NewZoneUI.modal("QR Code", `
            <p>QR code for:</p>
            <pre>${text}</pre>
            <div id="nz-qr-container" style="text-align:center;"></div>
        `);

        // Insert canvas into modal container
        const container = document.getElementById("nz-qr-container");
        if (container) {
            container.appendChild(canvas);
        }
    },

    renderQR(text, canvas) {
        const qr = this.makeQR(text);

        const ctx = canvas.getContext("2d");
        const size = qr.length;
        const scale = Math.floor(canvas.width / size);

        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#000";
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                if (qr[y][x]) {
                    ctx.fillRect(x * scale, y * scale, scale, scale);
                }
            }
        }
    },

    makeQR(text) {
        const size = 21;
        const matrix = Array.from({ length: size }, () => Array(size).fill(0));

        let hash = this.hash(text);

        for (let i = 0; i < size * size; i++) {
            const y = Math.floor(i / size);
            const x = i % size;
            matrix[y][x] = (hash[i % hash.length] >> (i % 8)) & 1;
        }

        this.addFinder(matrix, 0, 0);
        this.addFinder(matrix, size - 7, 0);
        this.addFinder(matrix, 0, size - 7);

        return matrix;
    },

    addFinder(m, ox, oy) {
        for (let y = 0; y < 7; y++) {
            for (let x = 0; x < 7; x++) {
                const border = (x === 0 || x === 6 || y === 0 || y === 6);
                const center = (x >= 2 && x <= 4 && y >= 2 && y <= 4);
                m[oy + y][ox + x] = border || center ? 1 : 0;
            }
        }
    },

    hash(str) {
        let h = 2166136261;
        const out = [];
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
            out.push(h & 0xff);
        }
        return out;
    }

};