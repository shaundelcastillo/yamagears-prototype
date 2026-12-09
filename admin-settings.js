// Default Settings & Seed Dataset Configurations
const defaultSettings = {
    storeName: "Yama Gears MTB & Apparel",
    storeEmail: "support@yamagears.com",
    currency: "₱",
    gcash: true,
    card: true,
    pickup: true
};

const defaultProductsSeed = [
    { id: 1, name: "Yama Gears Trail Jersey MTB", nameJa: "Yama Gears トレイルジャージ MTB", category: "jersey", type: "merch", price: 1250, stock: 15, specs: "Breathable Mesh, Quick-Dry, Japan Fabric", specsJa: "通気性メッシュ、速乾性、日本製ファブリック", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/jerseymtb-black.jpg" },
    { id: 2, name: "Yama Gears Trail Jersey MTB", nameJa: "Yama Gears トレイルジャージ MTB", category: "jersey", type: "merch", price: 1250, stock: 12, specs: "Breathable Mesh, Quick-Dry, Japan Fabric", specsJa: "通気性メッシュ、速乾性、日本製ファブリック", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/jerseymtb-grey.jpg" },
    { id: 3, name: "Yama Gears Heavyweight Hoodie", nameJa: "Yama Gears ヘビーウェイトフーディ", category: "hoodie", type: "merch", price: 1850, stock: 8, specs: "100% Cotton, Embroidered Mountain Logo", specsJa: "コットン100%、マウンテンロゴ刺繍", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/hoodie-black.jpg" },
    { id: 4, name: "Yama Gears Heavyweight Hoodie", nameJa: "Yama Gears ヘビーウェイトフーディ", category: "hoodie", type: "merch", price: 1850, stock: 10, specs: "100% Cotton, Embroidered Mountain Logo", specsJa: "コットン100%、マウンテンロゴ刺繍", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/hoodie-green.jpg" },
    { id: 22, name: "Fox Speedframe Pro Helmet", nameJa: "Fox Speedframe Pro ヘルメット", category: "gears", type: "bikes", price: 20999, stock: 4, specs: "Adjustable visor, optimized ventilation ports.", specsJa: "調整可能なバイザー、最適化されたベンチレーションポート。", image: "images/parts/fox profame.jpg" },
    { id: 27, name: "Bold Linkin 150 Pro Carbon", nameJa: "Bold Linkin 150 Pro カーボン", category: "bikes", type: "bikes", price: 138000, stock: 2, specs: "SRAM 1x12 Speed, Öhlins Air Suspension", specsJa: "SRAM 1x12速、Öhlins エアサスペンション", image: "images/bikes/bold linkin.jpg" }
];

const defaultOrdersSeed = [
    {
        id: "YG-9482",
        trackingId: "YG-9482",
        customer: "Juan Dela Cruz",
        date: "2026-10-05",
        payment: "GCash",
        total: 1250,
        status: "In Transit",
        items: [{ id: 1, name: "Yama Gears Trail Jersey MTB", qty: 1, quantity: 1, price: 1250, selectedSize: "L" }]
    },
    {
        id: "YG-1042",
        trackingId: "YG-1042",
        customer: "Maria Santos",
        date: "2026-10-04",
        payment: "Card",
        total: 20999,
        status: "Delivered",
        items: [{ id: 22, name: "Fox Speedframe Pro Helmet", qty: 1, quantity: 1, price: 20999, selectedSize: null }]
    },
    {
        id: "YG-5531",
        trackingId: "YG-5531",
        customer: "Alex Mercer",
        date: "2026-10-06",
        payment: "Store Pickup",
        total: 138000,
        status: "Processing",
        items: [{ id: 27, name: "Bold Linkin 150 Pro Carbon", qty: 1, quantity: 1, price: 138000, selectedSize: null }]
    }
];

const defaultInquiriesSeed = [
    { id: 101, name: "Mark Cruz", email: "markcruz@gmail.com", message: "Do you have size XL available for the Yama Gears Trail Jersey?", date: "11/14/2026 08:30 AM", status: "Pending", adminReply: "" }
];

const SETTINGS_DB_KEY = "yama_settings_db";

document.addEventListener("DOMContentLoaded", () => {
    loadSettings();
    applyLiveStorefrontSync();
});

window.addEventListener("storage", (e) => {
    if (!e.key || e.key === SETTINGS_DB_KEY) {
        if (document.getElementById("store-name")) {
            loadSettings();
        }
        applyLiveStorefrontSync();
    }
});

function getCurrentSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_DB_KEY));
        return { ...defaultSettings, ...(saved && typeof saved === "object" ? saved : {}) };
    } catch (_) {
        return { ...defaultSettings };
    }
}

function persistSettings(nextSettings) {
    const normalized = { ...defaultSettings, ...nextSettings };
    localStorage.setItem(SETTINGS_DB_KEY, JSON.stringify(normalized));
    applyLiveStorefrontSync(normalized);
    window.dispatchEvent(new CustomEvent("yama:settings-updated", { detail: normalized }));
    return normalized;
}

// Load settings into form inputs
function loadSettings() {
    const settings = getCurrentSettings();

    const nameEl = document.getElementById("store-name");
    const emailEl = document.getElementById("store-email");
    const currencyEl = document.getElementById("store-currency");
    const gcashEl = document.getElementById("gcash-toggle");
    const cardEl = document.getElementById("card-toggle");
    const pickupEl = document.getElementById("pickup-toggle");

    if (nameEl) nameEl.value = settings.storeName;
    if (emailEl) emailEl.value = settings.storeEmail;
    if (currencyEl) currencyEl.value = settings.currency;

    if (gcashEl) gcashEl.checked = Boolean(settings.gcash);
    if (cardEl) cardEl.checked = Boolean(settings.card);
    if (pickupEl) pickupEl.checked = Boolean(settings.pickup);
}

// Save Profile Information
function saveStoreSettings(e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    const settings = getCurrentSettings();

    const nextName = (document.getElementById("store-name")?.value || "").trim();
    const nextEmail = (document.getElementById("store-email")?.value || "").trim();
    const nextCurrency = (document.getElementById("store-currency")?.value || "").trim() || "₱";

    if (!nextName) {
        showToast("Store Name is required.");
        document.getElementById("store-name")?.focus();
        return;
    }

    if (nextEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
        showToast("Please enter a valid contact email.");
        document.getElementById("store-email")?.focus();
        return;
    }

    settings.storeName = nextName;
    settings.storeEmail = nextEmail;
    settings.currency = nextCurrency;

    persistSettings(settings);
    showToast("Store profile saved successfully!");
}

// Save Payment Method Preferences
function savePaymentSettings(e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    const settings = getCurrentSettings();

    settings.gcash = Boolean(document.getElementById("gcash-toggle")?.checked);
    settings.card = Boolean(document.getElementById("card-toggle")?.checked);
    settings.pickup = Boolean(document.getElementById("pickup-toggle")?.checked);

    persistSettings(settings);
    showToast("Payment options updated successfully!");
}

function replaceCurrencyPrefix(text, currencySymbol) {
    if (!text || typeof text !== "string") return text;
    const sym = String(currencySymbol || "₱").trim();
    if (!sym) return text;
    if (/^(php|usd|jpy)$/i.test(sym)) {
        return text.replace(/(?:₱|PHP\s*|\$\s*|¥\s*)(?=\d)/gi, `${sym.toUpperCase()} `);
    }
    return text.replace(/(?:₱|PHP\s*|\$\s*|¥\s*)(?=\d)/gi, sym);
}

function syncStorefrontAndPaymentControls(settings) {
    const fileName = (window.location.pathname.split("/").pop() || "").toLowerCase();
    const isStorefrontPage = ["", "index.html", "products.html", "product-detail.html", "contact.html", "track-order.html"].includes(fileName);

    if (isStorefrontPage && document.title && document.title.includes("Yama Gears")) {
        document.title = document.title.replace(/Yama Gears(?:\s+MTB\s*&\s*Apparel)?/gi, settings.storeName);
    }

    if (isStorefrontPage) {
        document.querySelectorAll("[data-store-name], .brand-name, .logo-text, .store-title").forEach(el => {
            el.textContent = settings.storeName;
        });

        document.querySelectorAll("[data-store-email], .store-email").forEach(el => {
            el.textContent = settings.storeEmail;
        });

        const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
            const parentTag = textNode.parentElement?.tagName;
            if (!parentTag || ["SCRIPT", "STYLE", "TEXTAREA", "INPUT"].includes(parentTag)) continue;
            const nextVal = replaceCurrencyPrefix(textNode.nodeValue, settings.currency);
            if (nextVal !== textNode.nodeValue) {
                textNode.nodeValue = nextVal;
            }
        }
    }

    document.querySelectorAll("input[type='radio'], input[type='checkbox'], label").forEach(el => {
        if (el.id && ["gcash-toggle", "card-toggle", "pickup-toggle"].includes(el.id)) return;
        const labelText = (el.textContent || "").toLowerCase();
        const control = el.tagName === "LABEL"
            ? el.querySelector("input[type='radio'], input[type='checkbox']")
            : (el.matches("input") ? el : null);

        if (!control) return;
        const wrapper = el.closest(".payment-option, .payment-method, .form-check, label") || control.parentElement;

        if (labelText.includes("gcash") && wrapper) {
            wrapper.style.display = settings.gcash ? "" : "none";
            control.disabled = !settings.gcash;
        } else if ((labelText.includes("card") || labelText.includes("credit") || labelText.includes("debit")) && wrapper) {
            wrapper.style.display = settings.card ? "" : "none";
            control.disabled = !settings.card;
        } else if ((labelText.includes("pickup") || labelText.includes("store pickup")) && wrapper) {
            wrapper.style.display = settings.pickup ? "" : "none";
            control.disabled = !settings.pickup;
        }
    });

    document.querySelectorAll("select").forEach(select => {
        const meta = `${select.id || ""} ${select.name || ""}`.toLowerCase();
        if (!meta.includes("payment") && !meta.includes("method") && !meta.includes("pay-method")) return;

        Array.from(select.options).forEach(opt => {
            const val = (opt.value || opt.textContent || "").toLowerCase().trim();
            if (!val || val === "all") return;

            if (val === "gcash" || val.includes("gcash")) {
                opt.hidden = !settings.gcash;
                opt.disabled = !settings.gcash;
            } else if (val === "card" || val.includes("card")) {
                opt.hidden = !settings.card;
                opt.disabled = !settings.card;
            } else if (val.includes("pickup")) {
                opt.hidden = !settings.pickup;
                opt.disabled = !settings.pickup;
            }
        });

        if (select.selectedOptions.length > 0 && select.selectedOptions[0].disabled) {
            const firstEnabled = Array.from(select.options).find(o => !o.disabled && !o.hidden);
            if (firstEnabled) select.value = firstEnabled.value;
        }
    });
}

function applyLiveStorefrontSync(customSettings) {
    const settings = customSettings || getCurrentSettings();
    syncStorefrontAndPaymentControls(settings);
}

// Export Database JSON Backup
function exportDatabase() {
    const backupData = {
        exportedAt: new Date().toISOString(),
        products: JSON.parse(localStorage.getItem("yama_products_db")) || defaultProductsSeed,
        orders: JSON.parse(localStorage.getItem("yama_orders_db")) || defaultOrdersSeed,
        inquiries: JSON.parse(localStorage.getItem("yama_inquiries_db")) || defaultInquiriesSeed,
        payments: JSON.parse(localStorage.getItem("yama_payments_db")) || [],
        settings: getCurrentSettings()
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `yama_gears_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast("Database backup exported!");
}

// Import Database JSON Backup
function importDatabaseFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            const data = parsed && typeof parsed.data === "object" && parsed.data !== null ? parsed.data : parsed;

            if (Array.isArray(data.products)) {
                localStorage.setItem("yama_products_db", JSON.stringify(data.products));
            }
            if (Array.isArray(data.orders)) {
                localStorage.setItem("yama_orders_db", JSON.stringify(data.orders));
            }
            if (Array.isArray(data.inquiries)) {
                localStorage.setItem("yama_inquiries_db", JSON.stringify(data.inquiries));
            }
            if (Array.isArray(data.payments)) {
                localStorage.setItem("yama_payments_db", JSON.stringify(data.payments));
            }
            if (data.settings && typeof data.settings === "object") {
                persistSettings(data.settings);
                loadSettings();
            }

            showToast("Database backup imported!");
        } catch (_) {
            showToast("Invalid JSON backup file.");
        }
    };
    reader.readAsText(file);
}

// Reset Storage Data to Initial Default State
function resetDatabase() {
    if (confirm("Are you sure you want to reset all stored products, orders, inquiries, and settings? This action cannot be undone.")) {
        localStorage.setItem("yama_products_db", JSON.stringify(defaultProductsSeed));
        localStorage.setItem("yama_orders_db", JSON.stringify(defaultOrdersSeed));
        localStorage.setItem("yama_inquiries_db", JSON.stringify(defaultInquiriesSeed));
        localStorage.setItem(SETTINGS_DB_KEY, JSON.stringify(defaultSettings));
        localStorage.removeItem("yama_cart");

        loadSettings();
        applyLiveStorefrontSync(defaultSettings);
        showToast("System reset to default dataset!");
    }
}

// Toast Feedback Generator
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerText = message;
    toast.className = "toast show";
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
        toast.className = toast.className.replace("show", "");
    }, 3000);
}