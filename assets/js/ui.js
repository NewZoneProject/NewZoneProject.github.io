// NewZone — UI Helpers

window.NewZoneUI = {

    toast(message, type = "info") {
        const el = document.createElement("div");
        el.className = `nz-toast nz-${type}`;
        el.textContent = message;

        document.body.appendChild(el);

        setTimeout(() => {
            el.classList.add("show");
        }, 10);

        setTimeout(() => {
            el.classList.remove("show");
            setTimeout(() => el.remove(), 300);
        }, 2500);
    },

    modal(title, content) {
        const overlay = document.createElement("div");
        overlay.className = "nz-modal-overlay";

        const box = document.createElement("div");
        box.className = "nz-modal-box";

        const h = document.createElement("h3");
        h.textContent = title;

        const body = document.createElement("div");
        body.className = "nz-modal-body";
        body.innerHTML = content;

        const close = document.createElement("button");
        close.textContent = "Close";
        close.className = "nz-modal-close";
        close.onclick = () => overlay.remove();

        box.appendChild(h);
        box.appendChild(body);
        box.appendChild(close);
        overlay.appendChild(box);

        document.body.appendChild(overlay);
    }

};