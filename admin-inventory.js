const FALLBACK_INVENTORY_PRODUCTS = [
    { id: 1, name: "Yama Gears Trail Jersey MTB", category: "jersey", type: "merch", price: 1250, stock: 15, specs: "Breathable Mesh, Quick-Dry, Japan Fabric" },
    { id: 2, name: "Yama Gears Trail Jersey MTB", category: "jersey", type: "merch", price: 1250, stock: 12, specs: "Breathable Mesh, Quick-Dry, Japan Fabric" },
    { id: 3, name: "Yama Gears Heavyweight Hoodie", category: "hoodie", type: "merch", price: 1850, stock: 8, specs: "100% Cotton, Embroidered Mountain Logo" },
    { id: 4, name: "Yama Gears Heavyweight Hoodie", category: "hoodie", type: "merch", price: 1850, stock: 10, specs: "100% Cotton, Embroidered Mountain Logo" },
    { id: 22, name: "Fox Speedframe Pro Helmet", category: "gears", type: "bikes", price: 20999, stock: 4, specs: "Adjustable visor, optimized ventilation ports." },
    { id: 27, name: "Bold Linkin 150 Pro Carbon", category: "bikes", type: "bikes", price: 138000, stock: 2, specs: "SRAM 1x12 Speed, Öhlins Air Suspension" }
];

document.addEventListener("DOMContentLoaded", () => {
    renderInventoryReport();

    window.addEventListener("storage", (event) => {
        if (event.key === "yama_products_db") {
            renderInventoryReport();
        }
    });
});

function escapeInventoryHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getInventoryProducts() {
    try {
        const parsed = JSON.parse(localStorage.getItem("yama_products_db"));
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (_) {}
    return FALLBACK_INVENTORY_PRODUCTS;
}

// Render summary cards and breakdown table based on live localStorage database
function renderInventoryReport() {
    const products = getInventoryProducts();
    const searchEl = document.getElementById("inventory-search");
    const lineEl = document.getElementById("line-filter");
    const catEl = document.getElementById("category-filter");

    const searchQuery = searchEl ? searchEl.value.toLowerCase().trim() : "";
    const lineFilter = lineEl ? lineEl.value : "all";
    const categoryFilter = catEl ? catEl.value : "all";

    const filteredProducts = products.filter(p => {
        const name = (p.name || "").toLowerCase();
        const category = (p.category || "").toLowerCase();
        const specs = (p.specs || "").toLowerCase();

        const matchesSearch =
            !searchQuery ||
            name.includes(searchQuery) ||
            category.includes(searchQuery) ||
            specs.includes(searchQuery);
        const matchesLine = lineFilter === "all" || p.type === lineFilter;
        const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;

        return matchesSearch && matchesLine && matchesCategory;
    });

    const tbody = document.getElementById("inventory-table-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (filteredProducts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No inventory records found.</td></tr>`;
    } else {
        filteredProducts.forEach(p => {
            const stock = Number(p.stock ?? 0);
            const price = Number(p.price ?? 0);
            const assetValue = stock * price;

            let statusBadge = "";
            if (stock === 0) {
                statusBadge = `<span class="badge badge-out">Out of Stock</span>`;
            } else if (stock <= 5) {
                statusBadge = `<span class="badge badge-warning">Low Stock</span>`;
            } else {
                statusBadge = `<span class="badge badge-stock">In Stock</span>`;
            }

            const lineLabel = p.type === "merch" ? "Primary (Merch)" : "Secondary (Bikes & Parts)";
            const safeName = escapeInventoryHtml(p.name);
            const safeSpecs = escapeInventoryHtml(p.specs || "");
            const safeCategory = escapeInventoryHtml(p.category ? p.category.toUpperCase() : "GENERAL");

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${safeName}</strong><br><small style="color:var(--text-muted);">${safeSpecs}</small></td>
                <td>${safeCategory}</td>
                <td>${escapeInventoryHtml(lineLabel)}</td>
                <td><strong>${stock}</strong></td>
                <td>₱${price.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</td>
                <td><strong>₱${assetValue.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong></td>
                <td>${statusBadge}</td>
            `;
            tbody.appendChild(tr);
        });
    }

    const absoluteTotalStock = products.reduce((acc, curr) => acc + Number(curr.stock ?? 0), 0);
    const absoluteTotalValue = products.reduce((acc, curr) => acc + (Number(curr.stock ?? 0) * Number(curr.price ?? 0)), 0);
    const absoluteLowStock = products.filter(p => Number(p.stock ?? 0) > 0 && Number(p.stock ?? 0) <= 5).length;
    const absoluteOutStock = products.filter(p => Number(p.stock ?? 0) === 0).length;

    document.getElementById("stat-total-stock").innerText = absoluteTotalStock;
    document.getElementById("stat-low-stock").innerText = absoluteLowStock;
    document.getElementById("stat-out-stock").innerText = absoluteOutStock;
    document.getElementById("stat-total-value").innerText = `₱${absoluteTotalValue.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
}

// Export JSON Functionality
function exportInventoryJSON() {
    const products = getInventoryProducts();
    const reportData = {
        generatedAt: new Date().toISOString(),
        totalProducts: products.length,
        inventory: products
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `yama_inventory_report_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}