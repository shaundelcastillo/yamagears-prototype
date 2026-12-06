const DEFAULT_ADMIN_ORDERS = [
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

function escapeOrderHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function loadOrdersCatalog() {
    try {
        const raw = localStorage.getItem("yama_orders_db");
        if (raw !== null) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch (_) {}
    localStorage.setItem("yama_orders_db", JSON.stringify(DEFAULT_ADMIN_ORDERS));
    return [...DEFAULT_ADMIN_ORDERS];
}

let ordersCatalog = loadOrdersCatalog();
let activeOrderId = null;

document.addEventListener("DOMContentLoaded", () => {
    ordersCatalog = loadOrdersCatalog();
    filterOrders();

    window.addEventListener("click", (e) => {
        const modal = document.getElementById("order-modal");
        if (e.target === modal) closeOrderModal();
    });

    window.addEventListener("storage", (e) => {
        if (e.key === "yama_orders_db") {
            ordersCatalog = loadOrdersCatalog();
            filterOrders();
        }
    });
});

function getOrderCustomerName(order) {
    if (typeof order.customer === "string" && order.customer.trim()) return order.customer.trim();
    if (order.customer && order.customer.fullName) return order.customer.fullName;
    if (order.customerName) return order.customerName;
    return "Customer";
}

function getOrderTotalAmount(order) {
    return Number(order.total ?? order.grandTotal ?? 0) || 0;
}

function getOrderPaymentLabel(order) {
    return String(order.payment || order.paymentMethod || "GCash").toUpperCase();
}

function getStatusBadgeClass(status) {
    if (status === "Delivered") return "badge badge-success";
    if (status === "Cancelled") return "badge badge-danger";
    if (status === "In Transit") return "badge badge-info";
    return "badge badge-warning";
}

function renderOrdersTable(orders) {
    const tbody = document.getElementById("orders-table-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (!Array.isArray(orders) || orders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">No matching orders found.</td></tr>`;
        return;
    }

    orders.forEach(order => {
        const orderId = String(order.id || order.trackingId || "");
        const customerName = getOrderCustomerName(order);
        const dateText = order.date || "-";
        const paymentText = getOrderPaymentLabel(order);
        const totalAmt = getOrderTotalAmount(order);
        const statusText = order.status || "Processing";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${escapeOrderHtml(orderId)}</strong></td>
            <td>${escapeOrderHtml(customerName)}</td>
            <td>${escapeOrderHtml(dateText)}</td>
            <td>${escapeOrderHtml(paymentText)}</td>
            <td>₱${totalAmt.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</td>
            <td><span class="${getStatusBadgeClass(statusText)}">${escapeOrderHtml(statusText)}</span></td>
            <td>
                <button type="button" class="btn btn-secondary" onclick="openOrderModal('${escapeOrderHtml(orderId)}')">
                    Manage
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function filterOrders() {
    ordersCatalog = loadOrdersCatalog();
    const searchEl = document.getElementById("order-search");
    const statusEl = document.getElementById("status-filter");

    const query = searchEl ? searchEl.value.toLowerCase().trim() : "";
    const statusFilter = statusEl ? statusEl.value : "all";

    const filtered = ordersCatalog.filter(order => {
        const orderId = String(order.id || order.trackingId || "").toLowerCase();
        const customerName = getOrderCustomerName(order).toLowerCase();
        const statusText = order.status || "Processing";

        const matchesQuery = !query || orderId.includes(query) || customerName.includes(query);
        const matchesStatus = statusFilter === "all" || statusText === statusFilter;
        return matchesQuery && matchesStatus;
    });

    renderOrdersTable(filtered);
}

function openOrderModal(orderId) {
    ordersCatalog = loadOrdersCatalog();
    const order = ordersCatalog.find(o => String(o.id || o.trackingId) === String(orderId));
    if (!order) return;

    activeOrderId = order.id || order.trackingId;

    document.getElementById("modal-order-id").innerText = `Order #${activeOrderId}`;
    document.getElementById("detail-customer").innerText = getOrderCustomerName(order);
    document.getElementById("detail-date").innerText = order.date || "-";
    document.getElementById("detail-payment").innerText = getOrderPaymentLabel(order);
    document.getElementById("detail-status-select").value = order.status || "Processing";
    document.getElementById("detail-total-amount").innerText =
        `₱${getOrderTotalAmount(order).toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;

    const itemsList = document.getElementById("detail-items-list");
    const items = Array.isArray(order.items) ? order.items : [];
    if (items.length === 0) {
        itemsList.innerHTML = `<li>No item details recorded.</li>`;
    } else {
        itemsList.innerHTML = items.map(item => {
            const qty = Math.max(1, parseInt(item.qty ?? item.quantity ?? 1, 10) || 1);
            const unitPrice = Number(item.price ?? 0) || 0;
            const sizePart = item.selectedSize ? ` (Size: ${escapeOrderHtml(item.selectedSize)})` : "";
            return `
                <li>
                    <span><strong>${escapeOrderHtml(item.name || "Item")}</strong>${sizePart} &times; ${qty}</span>
                    <strong>₱${(unitPrice * qty).toLocaleString("en-PH", { minimumFractionDigits: 2 })}</strong>
                </li>
            `;
        }).join("");
    }

    document.getElementById("order-modal").style.display = "flex";
}

function closeOrderModal() {
    activeOrderId = null;
    document.getElementById("order-modal").style.display = "none";
}

function adjustProductsStockFromOrderItems(items, deltaSign) {
    if (!Array.isArray(items) || items.length === 0) return;
    let productsDb = [];
    try {
        productsDb = JSON.parse(localStorage.getItem("yama_products_db")) || [];
    } catch (_) {
        return;
    }

    let modified = false;
    items.forEach(item => {
        const qty = Math.max(0, parseInt(item.qty ?? item.quantity ?? 1, 10) || 1);
        const match = productsDb.find(p =>
            (item.id !== undefined && String(p.id) === String(item.id))
            || String(p.name || "").toLowerCase() === String(item.name || "").toLowerCase()
        );
        if (match && typeof match.stock === "number") {
            match.stock = Math.max(0, match.stock + (qty * deltaSign));
            modified = true;
        }
    });

    if (modified) {
        localStorage.setItem("yama_products_db", JSON.stringify(productsDb));
    }
}

function saveOrderStatus() {
    if (!activeOrderId) return;

    const newStatus = document.getElementById("detail-status-select").value;
    const index = ordersCatalog.findIndex(o => String(o.id || o.trackingId) === String(activeOrderId));

    if (index !== -1) {
        const prevStatus = ordersCatalog[index].status;
        if (prevStatus !== "Cancelled" && newStatus === "Cancelled") {
            adjustProductsStockFromOrderItems(ordersCatalog[index].items, +1);
        } else if (prevStatus === "Cancelled" && newStatus !== "Cancelled") {
            adjustProductsStockFromOrderItems(ordersCatalog[index].items, -1);
        }

        ordersCatalog[index].status = newStatus;
        localStorage.setItem("yama_orders_db", JSON.stringify(ordersCatalog));
        filterOrders();
        closeOrderModal();
    }
}