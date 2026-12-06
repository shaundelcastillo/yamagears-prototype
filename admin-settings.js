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

document.addEventListener("DOMContentLoaded", () => {
    loadSettings();
});

function getCurrentSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem("yama_settings_db"));
        return { ...defaultSettings, ...(saved && typeof saved === "object" ? saved : {}) };
    } catch (_) {
        return { ...defaultSettings };
    }
}

// Load settings into form inputs
function loadSettings() {
    const settings = getCurrentSettings();

    document.getElementById("store-name").value = settings.storeName;
    document.getElementById("store-email").value = settings.storeEmail;
    document.getElementById("store-currency").value = settings.currency;

    document.getElementById("gcash-toggle").checked = Boolean(settings.gcash);
    document.getElementById("card-toggle").checked = Boolean(settings.card);
    document.getElementById("pickup-toggle").checked = Boolean(settings.pickup);
}

// Save Profile Information
function saveStoreSettings(e) {
    e.preventDefault();
    const settings = getCurrentSettings();

    settings.storeName = document.getElementById("store-name").value.trim();
    settings.storeEmail = document.getElementById("store-email").value.trim();
    settings.currency = document.getElementById("store-currency").value.trim() || "₱";

    localStorage.setItem("yama_settings_db", JSON.stringify(settings));
    showToast("Store profile saved successfully!");
}

// Save Payment Method Preferences
function savePaymentSettings(e) {
    e.preventDefault();
    const settings = getCurrentSettings();

    settings.gcash = document.getElementById("gcash-toggle").checked;
    settings.card = document.getElementById("card-toggle").checked;
    settings.pickup = document.getElementById("pickup-toggle").checked;

    localStorage.setItem("yama_settings_db", JSON.stringify(settings));
    showToast("Payment options updated successfully!");
}

// Export Database JSON Backup
function exportDatabase() {
    const backupData = {
        exportedAt: new Date().toISOString(),
        products: JSON.parse(localStorage.getItem("yama_products_db")) || defaultProductsSeed,
        orders: JSON.parse(localStorage.getItem("yama_orders_db")) || defaultOrdersSeed,
        inquiries: JSON.parse(localStorage.getItem("yama_inquiries_db")) || defaultInquiriesSeed,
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

// Reset Storage Data to Initial Default State
function resetDatabase() {
    if (confirm("Are you sure you want to reset all stored products, orders, inquiries, and settings? This action cannot be undone.")) {
        localStorage.setItem("yama_products_db", JSON.stringify(defaultProductsSeed));
        localStorage.setItem("yama_orders_db", JSON.stringify(defaultOrdersSeed));
        localStorage.setItem("yama_inquiries_db", JSON.stringify(defaultInquiriesSeed));
        localStorage.setItem("yama_settings_db", JSON.stringify(defaultSettings));
        localStorage.removeItem("yama_cart");

        loadSettings();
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