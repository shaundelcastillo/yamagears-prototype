// =====================================================
// YAMA GEARS SHARED FLOATING AI ASSISTANT (ALL ADMIN PAGES)
// =====================================================
(function () {
    if (window.__yamaSharedAiInitialized) return;
    window.__yamaSharedAiInitialized = true;

    const AI_DRAWER_OPEN_KEY = "yama_ai_drawer_open";
    const SHARED_PAYMENT_KEYS = ["yama_payments_db"];
    const SHARED_ORDER_KEYS = ["yama_orders_db", "yama_admin_orders", "yama_recent_orders", "orders"];
    const SHARED_PRODUCT_KEYS = ["yama_products_db", "yama_products", "products", "yama_inventory_db"];
    const SHARED_INQUIRY_KEYS = ["yama_inquiries_db", "yama_inquiries", "inquiries"];

    function parseAmt(raw) {
        if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
        if (!raw) return 0;
        const cleaned = String(raw).replace(/[^0-9.-]+/g, "");
        const num = parseFloat(cleaned);
        return Number.isFinite(num) ? num : 0;
    }

    function fmtPeso(amount) {
        return `PHP ${Number(amount || 0).toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;
    }

    function normalizePayMethod(raw) {
        const s = String(raw || "").trim();
        if (!s) return "Cash";
        const low = s.toLowerCase();
        if (low.includes("paymongo")) return "paymongo";
        if (low.includes("paypal")) return "paypal";
        if (low.includes("gcash")) return "GCash";
        if (low.includes("card") || low.includes("credit") || low.includes("debit")) return "Card";
        if (low.includes("bank") || low.includes("transfer") || low.includes("instapay") || low.includes("pesonet")) {
            return "Bank Transfer";
        }
        if (low === "cash") return "Cash";
        return s;
    }

    function readJsonArray(keys) {
        const items = [];
        keys.forEach(k => {
            try {
                const raw = localStorage.getItem(k);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    items.push(...parsed);
                } else if (parsed && Array.isArray(parsed.orders)) {
                    items.push(...parsed.orders);
                } else if (parsed && Array.isArray(parsed.products)) {
                    items.push(...parsed.products);
                }
            } catch (_) {}
        });
        return items;
    }

    function collectStoreSnapshot() {
        const payments = [];
        const seenPay = new Set();

        readJsonArray(SHARED_PAYMENT_KEYS).forEach((p, idx) => {
            if (!p || typeof p !== "object") return;
            const ref = String(p.receiptNo || p.id || `PAY-${idx + 1}`).trim();
            const key = ref.toLowerCase();
            if (seenPay.has(key)) return;
            seenPay.add(key);
            payments.push({
                payer: String(p.payer || "Customer"),
                method: normalizePayMethod(p.method),
                receiptNo: ref,
                amount: parseAmt(p.amount),
                date: String(p.date || "")
            });
        });

        const orders = [];
        const seenOrd = new Set();

        readJsonArray(SHARED_ORDER_KEYS).forEach((o, idx) => {
            if (!o || typeof o !== "object") return;
            const ref = String(o.receiptNo || o.orderId || o.id || `ORD-${idx + 1}`).trim();
            const key = ref.toLowerCase();
            if (seenOrd.has(key)) return;
            seenOrd.add(key);

            const customer = String(o.payer || o.customerName || o.customer || o.buyer || o.name || "Customer");
            const amount = parseAmt(o.amount ?? o.total ?? o.totalAmount ?? o.grandTotal ?? o.price);
            const status = String(o.status || "Pending");
            const method = normalizePayMethod(o.method || o.paymentMethod || o.payment || "Cash");

            orders.push({
                ref,
                customer,
                amount,
                status,
                method,
                date: String(o.date || o.createdAt || "")
            });

            if (!seenPay.has(key)) {
                seenPay.add(key);
                payments.push({
                    payer: customer,
                    method,
                    receiptNo: String(o.receiptNo || `YG-ORD-${ref}`),
                    amount,
                    date: String(o.date || o.createdAt || "")
                });
            }
        });

        const products = readJsonArray(SHARED_PRODUCT_KEYS).filter(item => item && typeof item === "object");
        const inquiries = readJsonArray(SHARED_INQUIRY_KEYS).filter(item => item && typeof item === "object");

        return { payments, orders, products, inquiries };
    }

    function generateReply(questionText) {
        const q = String(questionText || "").trim().toLowerCase();
        const { payments, orders, products, inquiries } = collectStoreSnapshot();
        const totalPayments = payments.reduce((s, x) => s + x.amount, 0);
        const totalOrders = orders.reduce((s, x) => s + x.amount, 0);

        if (q.includes("revenue") || q.includes("total") || q.includes("income") || q.includes("how much")) {
            const byMethod = {};
            payments.forEach(p => {
                byMethod[p.method] = (byMethod[p.method] || 0) + p.amount;
            });
            const methodLines = Object.entries(byMethod).map(([m, amt]) => `• ${m}: ${fmtPeso(amt)}`).join("\n");
            return [
                `Payments Total: ${fmtPeso(totalPayments)} (${payments.length} record(s)).`,
                orders.length ? `Orders Total: ${fmtPeso(totalOrders)} (${orders.length} order(s)).` : "",
                methodLines ? `By Payment Method:\n${methodLines}` : ""
            ].filter(Boolean).join("\n\n");
        }

        if (q.includes("method") || q.includes("paymongo") || q.includes("paypal") || q.includes("gcash") || q.includes("cash") || q.includes("card") || q.includes("bank")) {
            const matched = payments.filter(p => q.includes(p.method.toLowerCase()));
            if (matched.length > 0) {
                const sum = matched.reduce((s, x) => s + x.amount, 0);
                const list = matched.slice(0, 6).map(p => `• ${p.payer} (${p.receiptNo}) — ${fmtPeso(p.amount)}`);
                return `${matched.length} transaction(s) totaling ${fmtPeso(sum)}:\n${list.join("\n")}`;
            }
            const totals = {};
            payments.forEach(p => {
                totals[p.method] = (totals[p.method] || 0) + p.amount;
            });
            const lines = Object.entries(totals).map(([m, amt]) => `• ${m}: ${fmtPeso(amt)}`);
            return lines.length ? `Breakdown by method:\n${lines.join("\n")}` : "No payment transactions found.";
        }

        if (q.includes("order") || q.includes("status") || q.includes("pending") || q.includes("completed")) {
            if (!orders.length) return "No order records found in localStorage yet.";
            const counts = {};
            orders.forEach(o => {
                counts[o.status] = (counts[o.status] || 0) + 1;
            });
            const summary = Object.entries(counts).map(([st, c]) => `${st}: ${c}`).join(" | ");
            const top = orders.slice(0, 5).map(o => `• ${o.customer} (${o.ref}) — ${fmtPeso(o.amount)} [${o.status}]`);
            return `Orders (${summary}):\n${top.join("\n")}`;
        }

        if (q.includes("product") || q.includes("stock") || q.includes("inventory")) {
            if (!products.length) return "No product/inventory records found in localStorage yet.";
            const lowStock = products.filter(p => {
                const qty = Number(p.stock ?? p.quantity ?? p.qty ?? NaN);
                return Number.isFinite(qty) && qty <= 5;
            });
            const sample = products.slice(0, 5).map(p => {
                const name = p.name || p.title || p.productName || "Item";
                const qty = p.stock ?? p.quantity ?? p.qty ?? "-";
                return `• ${name} (Stock: ${qty})`;
            });
            return `Tracked ${products.length} product item(s)${lowStock.length ? ` (${lowStock.length} low stock <= 5)` : ""}:\n${sample.join("\n")}`;
        }

        if (q.includes("inquir") || q.includes("message") || q.includes("question")) {
            if (!inquiries.length) return "No customer inquiries found in localStorage yet.";
            const sample = inquiries.slice(0, 4).map(inq => `• ${inq.name || inq.sender || "Customer"}: ${inq.subject || inq.message || "Inquiry"}`);
            return `Tracked ${inquiries.length} inquiry item(s):\n${sample.join("\n")}`;
        }

        if (q.includes("recent") || q.includes("payer") || q.includes("receipt") || q.includes("activity")) {
            if (!payments.length) return "No payment records found.";
            const top = payments.slice(0, 5).map(p => `• ${p.payer} (${p.receiptNo}) — ${fmtPeso(p.amount)} [${p.method}]`);
            return `Recent payments:\n${top.join("\n")}`;
        }

        return `Store snapshot: ${payments.length} payment(s) (${fmtPeso(totalPayments)}), ${orders.length} order(s), ${products.length} product item(s), ${inquiries.length} inquiry item(s). Ask about "total revenue", "payment methods", "orders", "products/stock", or "recent payers".`;
    }

    function appendMessage(sender, text) {
        const log = document.getElementById("yama-ai-messages");
        if (!log) return;

        const isUser = sender === "user";
        const wrap = document.createElement("div");
        wrap.style.cssText = `display:flex; flex-direction:column; align-items:${isUser ? "flex-end" : "flex-start"}; gap:4px;`;

        const bubble = document.createElement("div");
        bubble.style.cssText = `
            max-width:88%; padding:10px 12px; border-radius:10px; font-size:13px; line-height:1.5;
            white-space:pre-line; background:${isUser ? "#e11d48" : "#18181b"}; color:#f4f4f5;
            border:1px solid ${isUser ? "#f43f5e" : "#27272a"};
        `;
        bubble.textContent = text;

        const label = document.createElement("span");
        label.style.cssText = "font-size:11px; color:#71717a;";
        label.textContent = isUser ? "You" : "Yama AI";

        wrap.appendChild(label);
        wrap.appendChild(bubble);
        log.appendChild(wrap);
        log.scrollTop = log.scrollHeight;
    }

    window.sendYamaAiPrompt = function (customText) {
        const input = document.getElementById("yama-ai-input");
        const prompt = String(customText ?? (input ? input.value : "")).trim();
        if (!prompt) return;
        appendMessage("user", prompt);
        if (input && !customText) input.value = "";
        appendMessage("ai", generateReply(prompt));
    };

    window.toggleYamaAiDrawer = function (forceOpen) {
        const drawer = document.getElementById("yama-ai-drawer");
        if (!drawer) return;
        const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : drawer.style.display !== "flex";
        drawer.style.display = shouldOpen ? "flex" : "none";
        localStorage.setItem(AI_DRAWER_OPEN_KEY, shouldOpen ? "1" : "0");
        if (shouldOpen) {
            const input = document.getElementById("yama-ai-input");
            if (input) setTimeout(() => input.focus(), 50);
        }
    };

    function mountAiAssistant() {
        if (!document.body || document.getElementById("yama-ai-widget-root")) return;

        const root = document.createElement("div");
        root.id = "yama-ai-widget-root";
        root.innerHTML = `
            <button
                type="button"
                id="yama-ai-fab"
                onclick="toggleYamaAiDrawer()"
                title="Open Yama Gears AI Assistant"
                style="
                    position:fixed; bottom:24px; right:24px; width:54px; height:54px; border-radius:50%;
                    border:1px solid #f43f5e; background:#e11d48; color:#fff; font-size:20px;
                    box-shadow:0 10px 25px rgba(0,0,0,0.45); cursor:pointer; z-index:99990;
                    display:flex; align-items:center; justify-content:center;
                "
            >
                <i class="fa-solid fa-robot"></i>
            </button>

            <div
                id="yama-ai-drawer"
                style="
                    display:none; position:fixed; bottom:90px; right:24px; width:370px;
                    max-width:calc(100vw - 32px); height:490px; max-height:calc(100vh - 120px);
                    background:#111113; color:#f4f4f5; border:1px solid #27272a; border-radius:12px;
                    box-shadow:0 18px 40px rgba(0,0,0,0.65); z-index:99995; flex-direction:column; overflow:hidden;
                "
            >
                <div style="padding:12px 14px; background:#18181b; border-bottom:1px solid #27272a; display:flex; align-items:center; justify-content:space-between;">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <i class="fa-solid fa-robot" style="color:#f43f5e;"></i>
                        <div>
                            <div style="font-size:14px; font-weight:700;">Yama AI Assistant</div>
                            <div style="font-size:11px; color:#a1a1aa;">All-admin dashboard helper</div>
                        </div>
                    </div>
                    <button
                        type="button"
                        onclick="toggleYamaAiDrawer(false)"
                        title="Close AI Assistant"
                        style="background:transparent; border:none; color:#a1a1aa; font-size:18px; cursor:pointer; padding:2px 6px;"
                    >&times;</button>
                </div>

                <div style="padding:8px 12px; border-bottom:1px solid #27272a; display:flex; gap:6px; flex-wrap:wrap; background:#141417;">
                    <button type="button" onclick="sendYamaAiPrompt('What is the total revenue?')" style="font-size:11px; padding:4px 8px; border-radius:999px; border:1px solid #27272a; background:#1f1f23; color:#e4e4e7; cursor:pointer;">Total Revenue</button>
                    <button type="button" onclick="sendYamaAiPrompt('Break down payments by method')" style="font-size:11px; padding:4px 8px; border-radius:999px; border:1px solid #27272a; background:#1f1f23; color:#e4e4e7; cursor:pointer;">By Method</button>
                    <button type="button" onclick="sendYamaAiPrompt('Show order status summary')" style="font-size:11px; padding:4px 8px; border-radius:999px; border:1px solid #27272a; background:#1f1f23; color:#e4e4e7; cursor:pointer;">Orders</button>
                    <button type="button" onclick="sendYamaAiPrompt('Show product stock summary')" style="font-size:11px; padding:4px 8px; border-radius:999px; border:1px solid #27272a; background:#1f1f23; color:#e4e4e7; cursor:pointer;">Products</button>
                </div>

                <div id="yama-ai-messages" style="flex:1; padding:12px; overflow-y:auto; display:flex; flex-direction:column; gap:10px;"></div>

                <form onsubmit="event.preventDefault(); sendYamaAiPrompt();" style="padding:10px; border-top:1px solid #27272a; background:#18181b; display:flex; gap:8px;">
                    <input
                        type="text"
                        id="yama-ai-input"
                        placeholder="Ask about revenue, orders, stock..."
                        autocomplete="off"
                        style="flex:1; padding:8px 10px; border-radius:8px; border:1px solid #27272a; background:#09090b; color:#f4f4f5; font-size:13px;"
                    />
                    <button
                        type="submit"
                        style="padding:8px 12px; border-radius:8px; border:1px solid #f43f5e; background:#e11d48; color:#fff; font-size:13px; font-weight:600; cursor:pointer;"
                    >Send</button>
                </form>
            </div>
        `;

        document.body.appendChild(root);
        appendMessage("ai", "Hi! I am available across your admin dashboard pages. Ask me about total revenue, payment methods, orders, products/stock, or recent payers.");

        if (localStorage.getItem(AI_DRAWER_OPEN_KEY) === "1") {
            window.toggleYamaAiDrawer(true);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountAiAssistant);
    } else {
        mountAiAssistant();
    }
})();