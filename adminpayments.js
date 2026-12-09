const PAYMENTS_STORAGE_KEY = "yama_payments_db";
const HIDDEN_ORDER_KEYS_STORAGE = "yama_hidden_payment_orders";

const ORDER_STORAGE_KEYS = [
    "yama_orders_db",
    "yama_admin_orders",
    "yama_recent_orders",
    "orders"
];

const DASHBOARD_PAGES = [
    { href: "admin.html", label: "Overview", icon: "fa-chart-pie" },
    { href: "adminproduct.html", label: "Products", icon: "fa-box" },
    { href: "adminorder.html", label: "Orders", icon: "fa-cart-shopping" },
    { href: "adminpayments.html", label: "Payments", icon: "fa-receipt" },
    { href: "admininventory.html", label: "Inventory Report", icon: "fa-warehouse" },
    { href: "admininquiries.html", label: "Inquiries", icon: "fa-comments" },
    { href: "adminsettings.html", label: "Settings", icon: "fa-gear" }
];

const DEFAULT_MANUAL_PAYMENTS = [
    {
        id: "manual-1",
        source: "manual",
        date: "Dec 10, 2026 12:05 AM",
        payer: "Walk-in Customer 01",
        type: "Walk-in Service",
        method: "Cash",
        receiptNo: "YG-OR-00411",
        amount: 1500.00,
        notes: "Suspension tuning & brake bleed"
    },
    {
        id: "manual-2",
        source: "manual",
        date: "Dec 09, 2026 04:35 PM",
        payer: "Kenji Takahashi",
        type: "Bike Order",
        method: "Bank Transfer",
        receiptNo: "YG-OR-00412",
        amount: 138000.00,
        notes: "Bold Linkin 150 Pro Carbon"
    }
];

function escapePaymentHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function parseNumericAmount(raw) {
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
    if (!raw) return 0;
    const cleaned = String(raw).replace(/[^0-9.-]+/g, "");
    const parsed = parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeMethod(rawMethod) {
    const trimmed = String(rawMethod || "").trim();
    if (!trimmed) return "Cash";
    const lower = trimmed.toLowerCase();
    if (lower === "paymongo" || lower.includes("paymongo")) return "paymongo";
    if (lower === "paypal" || lower.includes("paypal")) return "paypal";
    if (lower.includes("gcash")) return "GCash";
    if (lower.includes("card") || lower.includes("credit") || lower.includes("debit")) return "Card";
    if (lower.includes("bank") || lower.includes("transfer") || lower.includes("instapay") || lower.includes("pesonet")) {
        return "Bank Transfer";
    }
    if (lower === "cash") return "Cash";
    return trimmed;
}

function getHiddenOrderKeys() {
    const raw = localStorage.getItem(HIDDEN_ORDER_KEYS_STORAGE);
    if (!raw) return new Set();
    try {
        const parsed = JSON.parse(raw);
        return new Set(Array.isArray(parsed) ? parsed.map(k => String(k).toLowerCase()) : []);
    } catch (_) {
        return new Set();
    }
}

function hideOrderKey(key) {
    const set = getHiddenOrderKeys();
    set.add(String(key).toLowerCase());
    localStorage.setItem(HIDDEN_ORDER_KEYS_STORAGE, JSON.stringify(Array.from(set)));
}

function getManualPaymentsList() {
    const raw = localStorage.getItem(PAYMENTS_STORAGE_KEY);
    if (!raw) {
        localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(DEFAULT_MANUAL_PAYMENTS));
        return [...DEFAULT_MANUAL_PAYMENTS];
    }

    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            return parsed;
        }
    } catch (_) {}

    localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(DEFAULT_MANUAL_PAYMENTS));
    return [...DEFAULT_MANUAL_PAYMENTS];
}

function saveManualPaymentsList(list) {
    localStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(list));
}

function getCurrentAdminOrderTransactions() {
    const transactions = [];
    const seenKeys = new Set();
    const hiddenKeys = getHiddenOrderKeys();

    ORDER_STORAGE_KEYS.forEach((storageKey, keyIdx) => {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return;

        let parsed = null;
        try {
            parsed = JSON.parse(raw);
        } catch (_) {
            return;
        }

        const list = Array.isArray(parsed)
            ? parsed
            : (parsed && Array.isArray(parsed.orders) ? parsed.orders : []);

        list.forEach((order, index) => {
            if (!order || typeof order !== "object") return;

            const orderRef = order.receiptNo || order.orderId || order.id || `ORD-${keyIdx + 1}-${index + 1}`;
            const dedupeKey = String(orderRef).trim().toLowerCase();
            if (seenKeys.has(dedupeKey) || hiddenKeys.has(dedupeKey)) return;
            seenKeys.add(dedupeKey);

            const payer =
                order.payer ||
                order.customerName ||
                order.customer ||
                order.buyer ||
                order.name ||
                "Storefront Order";

            const amount = parseNumericAmount(
                order.amount ?? order.total ?? order.totalAmount ?? order.grandTotal ?? order.price
            );

            const dateLabel =
                order.date ||
                order.createdAt ||
                order.timestamp ||
                new Date().toLocaleString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                });

            const statusText = order.status ? ` [${order.status}]` : "";
            const itemsSummary = Array.isArray(order.items) && order.items.length > 0
                ? order.items.map(it => it.name || it.title || it.productName).filter(Boolean).join(", ")
                : (order.notes || order.item || "");

            transactions.push({
                id: `order-${orderRef}`,
                orderRef: String(orderRef),
                source: "admin-order",
                date: String(dateLabel),
                payer: String(payer),
                type: order.type || "Order Transaction",
                method: normalizeMethod(order.method || order.paymentMethod || order.payment),
                receiptNo: String(order.receiptNo || `YG-ORD-${order.orderId || order.id || index + 1}`),
                amount,
                notes: `${itemsSummary || `Order Ref: ${orderRef}`}${statusText}`.trim()
            });
        });
    });

    return transactions;
}

function getAllCurrentTransactions() {
    const adminOrders = getCurrentAdminOrderTransactions();
    const manualPayments = getManualPaymentsList().map(p => ({
        ...p,
        source: p.source || "manual",
        method: normalizeMethod(p.method)
    }));
    return [...adminOrders, ...manualPayments];
}

function syncMethodFilterOptions(allTransactions) {
    const select = document.getElementById("payment-method-filter");
    if (!select) return;

    const currentVal = select.value || "all";
    const baseOptions = ["paymongo", "paypal", "Cash", "Card", "Bank Transfer", "GCash"];
    const seen = new Set(baseOptions.map(m => m.toLowerCase()));
    const dynamicMethods = [];

    allTransactions.forEach(item => {
        const method = normalizeMethod(item.method);
        if (method && !seen.has(method.toLowerCase())) {
            seen.add(method.toLowerCase());
            dynamicMethods.push(method);
        }
    });

    const finalOptions = [...baseOptions, ...dynamicMethods];
    select.innerHTML = [
        `<option value="all">All Methods</option>`,
        ...finalOptions.map(m => `<option value="${escapePaymentHtml(m)}">${escapePaymentHtml(m)}</option>`)
    ].join("");

    const matchingOption = Array.from(select.options).find(
        opt => opt.value.toLowerCase() === String(currentVal).toLowerCase()
    );
    select.value = matchingOption ? matchingOption.value : "all";
}

function generateNextReceiptNo(list) {
    let maxNum = 412;
    list.forEach(item => {
        const match = String(item.receiptNo || "").match(/(\d+)$/);
        if (match) {
            const num = parseInt(match[1], 10);
            if (!Number.isNaN(num) && num > maxNum) {
                maxNum = num;
            }
        }
    });
    return `YG-OR-${String(maxNum + 1).padStart(5, "0")}`;
}

function formatPeso(amount) {
    return `PHP ${Number(amount || 0).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
}

function renderPaymentsTable(items) {
    const tbody = document.getElementById("payments-table-body");
    if (!tbody) return;

    if (!items || items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No current transactions found.</td></tr>`;
        return;
    }

    tbody.innerHTML = items.map(item => {
        const sourceTag = item.source === "admin-order"
            ? `<br><small style="color: var(--text-muted);">Live Admin Order</small>`
            : "";

        return `
            <tr>
                <td>${escapePaymentHtml(item.date)}</td>
                <td><strong>${escapePaymentHtml(item.payer)}</strong>${sourceTag}</td>
                <td>${escapePaymentHtml(item.type)}</td>
                <td>${escapePaymentHtml(item.method)}</td>
                <td><span class="receipt-no-badge">${escapePaymentHtml(item.receiptNo)}</span></td>
                <td class="amount-cell">${formatPeso(item.amount)}</td>
                <td>
                    <button type="button" class="btn btn-secondary" onclick="openReceiptModal('${escapePaymentHtml(item.id)}')">
                        <i class="fa-solid fa-receipt"></i> Receipt
                    </button>
                    <button type="button" class="btn btn-danger" onclick="deletePayment('${escapePaymentHtml(item.id)}')" title="Delete record">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

function filterPayments() {
    const allTransactions = getAllCurrentTransactions();
    syncMethodFilterOptions(allTransactions);

    const query = (document.getElementById("payment-search-input")?.value || "").toLowerCase().trim();
    const selectedType = document.getElementById("payment-type-filter")?.value || "all";
    const selectedMethod = (document.getElementById("payment-method-filter")?.value || "all").toLowerCase();

    const filtered = allTransactions.filter(item => {
        const itemMethod = normalizeMethod(item.method).toLowerCase();
        const matchesQuery =
            (item.payer || "").toLowerCase().includes(query) ||
            (item.receiptNo || "").toLowerCase().includes(query) ||
            (item.type || "").toLowerCase().includes(query) ||
            (item.method || "").toLowerCase().includes(query) ||
            (item.notes || "").toLowerCase().includes(query);

        const matchesType = selectedType === "all" || item.type === selectedType;
        const matchesMethod = selectedMethod === "all" || itemMethod === selectedMethod;

        return matchesQuery && matchesType && matchesMethod;
    });

    renderPaymentsTable(filtered);
}

function openRecordPaymentModal() {
    const list = getAllCurrentTransactions();
    document.getElementById("record-payment-form").reset();
    document.getElementById("pay-receipt-no").value = generateNextReceiptNo(list);
    document.getElementById("record-payment-modal").style.display = "flex";
}

function closeRecordPaymentModal() {
    document.getElementById("record-payment-modal").style.display = "none";
}

function handleRecordPaymentSubmit(e) {
    e.preventDefault();

    const manualList = getManualPaymentsList();
    const nowLabel = new Date().toLocaleString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    const newPayment = {
        id: `manual-${Date.now()}`,
        source: "manual",
        date: nowLabel,
        payer: document.getElementById("pay-payer").value.trim(),
        type: document.getElementById("pay-type").value,
        method: normalizeMethod(document.getElementById("pay-method").value),
        receiptNo: document.getElementById("pay-receipt-no").value.trim(),
        amount: parseFloat(document.getElementById("pay-amount").value) || 0,
        notes: document.getElementById("pay-notes").value.trim()
    };

    manualList.unshift(newPayment);
    saveManualPaymentsList(manualList);
    filterPayments();
    closeRecordPaymentModal();
    showPaymentToast("Payment Recorded", `${newPayment.receiptNo} (${formatPeso(newPayment.amount)}) saved.`);
}

function openReceiptModal(id) {
    const item = getAllCurrentTransactions().find(p => String(p.id) === String(id));
    if (!item) return;

    const notesRow = item.notes
        ? `<div class="receipt-row"><span>Reference:</span><span>${escapePaymentHtml(item.notes)}</span></div>`
        : "";

    document.getElementById("receipt-details").innerHTML = `
        <div class="receipt-box">
            <div class="receipt-box-header">
                <h4>YAMA <span>GEARS</span></h4>
                <small style="color: var(--text-muted);">Official Payment Receipt</small>
            </div>
            <div class="receipt-row"><span>Receipt No.:</span><strong>${escapePaymentHtml(item.receiptNo)}</strong></div>
            <div class="receipt-row"><span>Date:</span><span>${escapePaymentHtml(item.date)}</span></div>
            <div class="receipt-row"><span>Payer:</span><span>${escapePaymentHtml(item.payer)}</span></div>
            <div class="receipt-row"><span>Type:</span><span>${escapePaymentHtml(item.type)}</span></div>
            <div class="receipt-row"><span>Payment Method:</span><span>${escapePaymentHtml(item.method)}</span></div>
            ${notesRow}
            <div class="receipt-row receipt-total">
                <span>Total Amount Paid:</span>
                <span style="color: var(--success);">${formatPeso(item.amount)}</span>
            </div>
        </div>
    `;

    document.getElementById("receipt-modal").style.display = "flex";
}

function closeReceiptModal() {
    document.getElementById("receipt-modal").style.display = "none";
}

function deletePayment(id) {
    const target = getAllCurrentTransactions().find(p => String(p.id) === String(id));
    if (!target) return;

    if (target.source === "admin-order") {
        hideOrderKey(target.orderRef);
    } else {
        const updated = getManualPaymentsList().filter(p => String(p.id) !== String(id));
        saveManualPaymentsList(updated);
    }

    filterPayments();
    showPaymentToast("Payment Deleted", `Removed receipt ${target.receiptNo}.`, true);
}

function syncAllDashboardLinks() {
    const currentPage = (window.location.pathname.split("/").pop() || "adminpayments.html").toLowerCase();
    const navMenu = document.querySelector(".sidebar .nav-menu");
    if (!navMenu) return;

    navMenu.innerHTML = DASHBOARD_PAGES.map(page => {
        const isActive = currentPage === page.href.toLowerCase();
        return `<a href="${page.href}" class="nav-item${isActive ? " active" : ""}"><i class="fa-solid ${page.icon}"></i> ${page.label}</a>`;
    }).join("");
}

function showPaymentToast(title, message, isDanger = false) {
    let toast = document.getElementById("payment-toast-notification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "payment-toast-notification";
        toast.style.cssText = `
            position: fixed; bottom: 30px; right: 30px; background: #1a1a1a; color: #fff;
            padding: 16px 20px; border-radius: 8px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            display: flex; align-items: center; gap: 14px; z-index: 99999;
            transform: translateY(120px); opacity: 0; transition: transform 0.3s ease, opacity 0.3s ease;
            border: 1px solid #333;
        `;
        toast.innerHTML = `
            <i id="payment-toast-icon" class="fa-solid fa-circle-check" style="font-size: 22px;"></i>
            <div>
                <h4 id="payment-toast-title" style="margin: 0 0 4px 0; font-size: 15px; font-weight: 700;"></h4>
                <p id="payment-toast-desc" style="margin: 0; font-size: 13px; color: #aaa;"></p>
            </div>
        `;
        document.body.appendChild(toast);
    }

    const icon = document.getElementById("payment-toast-icon");
    icon.className = isDanger ? "fa-solid fa-triangle-exclamation" : "fa-solid fa-circle-check";
    icon.style.color = isDanger ? "#dc3545" : "#2ea44f";

    document.getElementById("payment-toast-title").innerText = title;
    document.getElementById("payment-toast-desc").innerText = message;

    setTimeout(() => {
        toast.style.transform = "translateY(0)";
        toast.style.opacity = "1";
    }, 10);

    setTimeout(() => {
        toast.style.transform = "translateY(120px)";
        toast.style.opacity = "0";
    }, 4000);
}

document.addEventListener("DOMContentLoaded", () => {
    syncAllDashboardLinks();
    filterPayments();

    window.addEventListener("storage", (e) => {
        if (!e.key || ORDER_STORAGE_KEYS.includes(e.key) || e.key === PAYMENTS_STORAGE_KEY || e.key === HIDDEN_ORDER_KEYS_STORAGE) {
            filterPayments();
        }
    });

    window.addEventListener("click", (e) => {
        const recordModal = document.getElementById("record-payment-modal");
        const receiptModal = document.getElementById("receipt-modal");
        if (e.target === recordModal) closeRecordPaymentModal();
        if (e.target === receiptModal) closeReceiptModal();
    });
});