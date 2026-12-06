const SEED_PRODUCTS = [
    { id: 1, name: "Yama Gears Trail Jersey MTB", nameJa: "Yama Gears トレイルジャージ MTB", category: "jersey", type: "merch", price: 1250, stock: 15, specs: "Breathable Mesh, Quick-Dry, Japan Fabric", specsJa: "通気性メッシュ、速乾性、日本製ファブリック", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/jerseymtb-black.jpg" },
    { id: 2, name: "Yama Gears Trail Jersey MTB", nameJa: "Yama Gears トレイルジャージ MTB", category: "jersey", type: "merch", price: 1250, stock: 12, specs: "Breathable Mesh, Quick-Dry, Japan Fabric", specsJa: "通気性メッシュ、速乾性、日本製ファブリック", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/jerseymtb-grey.jpg" },
    { id: 3, name: "Yama Gears Heavyweight Hoodie", nameJa: "Yama Gears ヘビーウェイトフーディ", category: "hoodie", type: "merch", price: 1850, stock: 8, specs: "100% Cotton, Embroidered Mountain Logo", specsJa: "コットン100%、マウンテンロゴ刺繍", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/hoodie-black.jpg" },
    { id: 4, name: "Yama Gears Heavyweight Hoodie", nameJa: "Yama Gears ヘビーウェイトフーディ", category: "hoodie", type: "merch", price: 1850, stock: 10, specs: "100% Cotton, Embroidered Mountain Logo", specsJa: "コットン100%、マウンテンロゴ刺繍", sizes: ["S", "M", "L", "XL", "2XL", "3XL"], image: "images/hoodie-green.jpg" },
    { id: 22, name: "Fox Speedframe Pro Helmet", nameJa: "Fox Speedframe Pro ヘルメット", category: "gears", type: "bikes", price: 20999, stock: 4, specs: "Adjustable visor, optimized ventilation ports.", specsJa: "調整可能なバイザー、最適化されたベンチレーションポート。", image: "images/parts/fox profame.jpg" },
    { id: 27, name: "Bold Linkin 150 Pro Carbon", nameJa: "Bold Linkin 150 Pro カーボン", category: "bikes", type: "bikes", price: 138000, stock: 2, specs: "SRAM 1x12 Speed, Öhlins Air Suspension", specsJa: "SRAM 1x12速、Öhlins エアサスペンション", image: "images/bikes/bold linkin.jpg" }
];

const SEED_ORDERS = [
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

const SEED_INQUIRIES = [
    { id: 101, name: "Mark Cruz", email: "markcruz@gmail.com", message: "Do you have size XL available for the Yama Gears Trail Jersey?", date: "11/14/2026 08:30 AM", status: "Pending", adminReply: "" }
];

function escapeDashHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getStoredProducts() {
    try {
        const parsed = JSON.parse(localStorage.getItem("yama_products_db"));
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (_) {}
    return SEED_PRODUCTS;
}

function getStoredOrders() {
    try {
        const parsed = JSON.parse(localStorage.getItem("yama_orders_db"));
        if (Array.isArray(parsed)) return parsed;
    } catch (_) {}
    return SEED_ORDERS;
}

let adminProducts = getStoredProducts();
let adminOrders = getStoredOrders();

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    refreshAdminData();

    const productForm = document.getElementById("product-form");
    if (productForm) {
        productForm.addEventListener("submit", handleProductSubmit);
    }

    const settingsForm = document.getElementById("settings-form");
    if (settingsForm) {
        settingsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showDashBanner("Store settings saved for this session.");
        });
    }

    window.addEventListener("click", (e) => {
        const modal = document.getElementById("product-modal");
        if (e.target === modal) closeProductModal();
    });
});

function refreshAdminData() {
    adminProducts = getStoredProducts();
    adminOrders = getStoredOrders();
    renderOverview();
    renderProductsTable();
    renderOrdersTable();
}

function resetDemoData() {
    localStorage.setItem("yama_products_db", JSON.stringify(SEED_PRODUCTS));
    localStorage.setItem("yama_orders_db", JSON.stringify(SEED_ORDERS));
    localStorage.setItem("yama_inquiries_db", JSON.stringify(SEED_INQUIRIES));
    localStorage.removeItem("yama_cart");
    refreshAdminData();
    showDashBanner("Demo data restored to default products, orders, and inquiries.");
}

function showDashBanner(msg) {
    let banner = document.getElementById("dash-status-banner");
    if (!banner) {
        banner = document.createElement("div");
        banner.id = "dash-status-banner";
        banner.style.cssText = `
            position: fixed; bottom: 24px; right: 24px; background: #141414; color: #fff;
            padding: 12px 18px; border-radius: 8px; border: 1px solid #2ecc71;
            box-shadow: 0 8px 24px rgba(0,0,0,0.35); font-size: 13px; z-index: 9999;
        `;
        document.body.appendChild(banner);
    }
    banner.textContent = msg;
    banner.style.display = "block";
    clearTimeout(banner._timer);
    banner._timer = setTimeout(() => {
        banner.style.display = "none";
    }, 3200);
}

// Navigation & Hash Target Handling
function initNavigation() {
    const navItems = document.querySelectorAll(".nav-item[data-tab]");
    const pageTitle = document.getElementById("page-title");

    navItems.forEach(item => {
        const tabTarget = item.getAttribute("data-tab");
        const tabSection = document.getElementById(`tab-${tabTarget}`);
        if (!tabSection) return;

        item.addEventListener("click", (e) => {
            e.preventDefault();
            switchTab(tabTarget, item.innerText.trim());
        });
    });

    const hash = window.location.hash.replace('#', '');
    if (hash) {
        const targetNav = document.querySelector(`.nav-item[data-tab="${hash}"]`);
        if (targetNav && document.getElementById(`tab-${hash}`)) {
            switchTab(hash, targetNav.innerText.trim());
        }
    }
}

function switchTab(tabTarget, title) {
    const navItems = document.querySelectorAll(".nav-item[data-tab]");
    navItems.forEach(nav => nav.classList.remove("active"));

    const activeNav = document.querySelector(`.nav-item[data-tab="${tabTarget}"]`);
    if (activeNav) activeNav.classList.add("active");

    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
    const activeTab = document.getElementById(`tab-${tabTarget}`);
    if (activeTab) activeTab.classList.add("active");

    const pageTitle = document.getElementById("page-title");
    if (pageTitle && title) pageTitle.innerText = title;
}

// Render Overview Tab with live metrics
function renderOverview() {
    const salesEl = document.getElementById("metric-total-sales");
    const ordersCountEl = document.getElementById("metric-total-orders");
    const inventoryCountEl = document.getElementById("metric-inventory-count");

    const activeOrders = adminOrders.filter(o => o.status !== "Cancelled");
    const totalSales = activeOrders.reduce((sum, o) => sum + (Number(o.total ?? o.grandTotal ?? 0) || 0), 0);

    if (salesEl) {
        salesEl.innerText = `₱${totalSales.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (ordersCountEl) {
        ordersCountEl.innerText = String(adminOrders.length);
    }
    if (inventoryCountEl) {
        inventoryCountEl.innerText = String(adminProducts.length);
    }

    const tbody = document.getElementById("recent-orders-table");
    if (!tbody) return;

    const recent = adminOrders.slice(0, 6);
    if (recent.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">No recent orders.</td></tr>`;
        return;
    }

    tbody.innerHTML = recent.map(order => {
        const orderId = order.id || order.trackingId || "";
        const customerName = typeof order.customer === "string"
            ? order.customer
            : (order.customer?.fullName || order.customerName || "Customer");
        const firstItem = Array.isArray(order.items) && order.items[0] ? order.items[0] : {};
        const extraCount = Array.isArray(order.items) && order.items.length > 1 ? ` +${order.items.length - 1} more` : "";
        const productText = (firstItem.name || "Order Item") + extraCount;
        const sizeText = firstItem.selectedSize || "-";
        const paymentText = (order.payment || order.paymentMethod || "GCash").toUpperCase();
        const totalAmt = Number(order.total ?? order.grandTotal ?? 0) || 0;
        const statusText = order.status || "Processing";

        let badgeStyle = "background:#3b2f13; color:#f39c12;";
        if (statusText === "Delivered") badgeStyle = "background:#1e3a2a; color:#2ecc71;";
        else if (statusText === "Cancelled") badgeStyle = "background:#3d181c; color:#ff6b6b;";
        else if (statusText === "In Transit") badgeStyle = "background:#162c46; color:#5dade2;";

        return `
            <tr>
                <td><b>${escapeDashHtml(orderId)}</b></td>
                <td>${escapeDashHtml(customerName)}</td>
                <td>${escapeDashHtml(productText)}</td>
                <td>${escapeDashHtml(sizeText)}</td>
                <td>${escapeDashHtml(paymentText)}</td>
                <td>₱${totalAmt.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</td>
                <td><span style="padding:6px 12px; border-radius:6px; ${badgeStyle} font-weight:bold; font-size:12px;">${escapeDashHtml(statusText.toUpperCase())}</span></td>
            </tr>
        `;
    }).join("");
}

// Render Products Table
function renderProductsTable() {
    const tbody = document.getElementById("admin-products-table");
    if (!tbody) return;

    adminProducts = getStoredProducts();

    tbody.innerHTML = adminProducts.map(p => `
        <tr>
            <td><img src="${escapeDashHtml(p.image)}" class="img-thumb" alt="${escapeDashHtml(p.name)}" onerror="this.onerror=null; this.src='images/jerseymtb-black.jpg';"></td>
            <td><strong>${escapeDashHtml(p.name)}</strong><br><small style="color:var(--text-muted);">${escapeDashHtml(p.specs)}</small></td>
            <td>${escapeDashHtml(p.category ? p.category.toUpperCase() : 'GENERAL')}</td>
            <td>${p.type === 'merch' ? 'Primary' : 'Secondary'}</td>
            <td>₱${Number(p.price || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</td>
            <td>
                <button type="button" class="btn btn-secondary" onclick="editProduct(${Number(p.id)})"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn btn-danger" onclick="deleteProduct(${Number(p.id)})"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// Render Orders Tab
function renderOrdersTable() {
    const tbody = document.getElementById("all-orders-table");
    if (!tbody) return;

    adminOrders = getStoredOrders();
    tbody.innerHTML = adminOrders.map(order => {
        const orderId = order.id || order.trackingId || "";
        const customerName = typeof order.customer === "string"
            ? order.customer
            : (order.customer?.fullName || order.customerName || "Customer");
        const paymentText = (order.payment || order.paymentMethod || "GCash").toUpperCase();
        const totalAmt = Number(order.total ?? order.grandTotal ?? 0) || 0;
        const statusText = order.status || "Processing";

        return `
            <tr>
                <td><strong>${escapeDashHtml(orderId)}</strong></td>
                <td>${escapeDashHtml(customerName)}</td>
                <td>${escapeDashHtml(paymentText)}</td>
                <td>₱${totalAmt.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</td>
                <td><span class="badge ${statusText === 'Delivered' ? 'badge-success' : 'badge-warning'}">${escapeDashHtml(statusText)}</span></td>
                <td><a class="btn btn-secondary" href="adminorder.html">Manage</a></td>
            </tr>
        `;
    }).join('');
}

function openProductModal() {
    document.getElementById("modal-title").innerText = "Add New Product";
    document.getElementById("product-form").reset();
    document.getElementById("prod-id").value = "";
    document.getElementById("prod-image").value = "images/jerseymtb-black.jpg";
    document.getElementById("product-modal").style.display = "flex";
}

function closeProductModal() {
    document.getElementById("product-modal").style.display = "none";
}

function handleProductSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("prod-id").value;
    const name = document.getElementById("prod-name").value.trim();
    const category = document.getElementById("prod-category").value;
    const type = document.getElementById("prod-type").value;
    const price = parseFloat(document.getElementById("prod-price").value);
    const specs = document.getElementById("prod-specs").value.trim();
    const image = document.getElementById("prod-image").value.trim() || "images/jerseymtb-black.jpg";

    if (id) {
        const index = adminProducts.findIndex(p => String(p.id) === String(id));
        if (index !== -1) {
            adminProducts[index] = {
                ...adminProducts[index],
                id: parseInt(id, 10),
                name,
                category,
                type,
                price,
                stock: adminProducts[index].stock ?? 10,
                specs,
                image
            };
        }
    } else {
        adminProducts.push({
            id: Date.now(),
            name,
            category,
            type,
            price,
            stock: 10,
            specs,
            image
        });
    }

    saveAndRefresh();
    closeProductModal();
}

function editProduct(id) {
    const p = adminProducts.find(item => Number(item.id) === Number(id));
    if (!p) return;

    document.getElementById("prod-id").value = p.id;
    document.getElementById("prod-name").value = p.name;
    document.getElementById("prod-category").value = p.category;
    document.getElementById("prod-type").value = p.type;
    document.getElementById("prod-price").value = p.price;
    document.getElementById("prod-specs").value = p.specs;
    document.getElementById("prod-image").value = p.image;

    document.getElementById("modal-title").innerText = "Edit Product";
    document.getElementById("product-modal").style.display = "flex";
}

function deleteProduct(id) {
    adminProducts = adminProducts.filter(p => Number(p.id) !== Number(id));
    saveAndRefresh();
    showDashBanner("Product removed from catalog.");
}

function saveAndRefresh() {
    localStorage.setItem("yama_products_db", JSON.stringify(adminProducts));
    refreshAdminData();
}