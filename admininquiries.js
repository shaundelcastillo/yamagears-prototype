let inquiriesList = JSON.parse(localStorage.getItem("yama_inquiries_db")) || [
    { id: 101, name: "Mark Cruz", email: "markcruz@gmail.com", message: "Do you have size XL available for the Yama Gears Trail Jersey?", date: "11/14/2026 08:30 AM", status: "Pending", adminReply: "" }
];

function escapeInquiryHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function showInquiryToast(title, message) {
    let toast = document.getElementById("admin-toast-notification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "admin-toast-notification";
        toast.style.cssText = `
            position: fixed; bottom: 30px; right: 30px; background: #1a1a1a; color: #fff;
            padding: 16px 20px; border-radius: 8px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            display: flex; align-items: center; gap: 14px; z-index: 99999;
            transform: translateY(120px); opacity: 0; transition: transform 0.3s ease, opacity 0.3s ease;
            border-left: 5px solid #28a745; border: 1px solid #333;
        `;
        toast.innerHTML = `
            <i class="fa-solid fa-circle-check" style="font-size: 22px; color: #28a745;"></i>
            <div>
                <h4 id="admin-toast-title" style="margin: 0 0 4px 0; font-size: 15px; font-weight: 700;"></h4>
                <p id="admin-toast-desc" style="margin: 0; font-size: 13px; color: #aaa;"></p>
            </div>
        `;
        document.body.appendChild(toast);
    }

    document.getElementById("admin-toast-title").innerText = title;
    document.getElementById("admin-toast-desc").innerText = message;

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
    if (!localStorage.getItem("yama_inquiries_db")) {
        localStorage.setItem("yama_inquiries_db", JSON.stringify(inquiriesList));
    }
    renderInquiriesTable();
});

function renderInquiriesTable() {
    inquiriesList = JSON.parse(localStorage.getItem("yama_inquiries_db")) || [];
    const tbody = document.getElementById("inquiries-table-body");
    if (!tbody) return;

    tbody.innerHTML = "";

    if (inquiriesList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted);">No customer inquiries found.</td></tr>`;
        return;
    }

    inquiriesList.forEach(item => {
        const tr = document.createElement("tr");
        const isResolved = item.status === "Resolved";
        const safeEmail = escapeInquiryHtml(item.email);

        tr.innerHTML = `
            <td>${escapeInquiryHtml(item.date)}</td>
            <td><strong>${escapeInquiryHtml(item.name)}</strong></td>
            <td><a href="mailto:${safeEmail}" style="color:#005bd3;">${safeEmail}</a></td>
            <td>
                ${escapeInquiryHtml(item.message)}
                ${item.adminReply ? `<br><small style="color:#28a745;"><strong>Admin Reply:</strong> ${escapeInquiryHtml(item.adminReply)}</small>` : ''}
            </td>
            <td>
                <span class="badge" style="background: ${isResolved ? '#28a745' : '#f39c12'}; color: white; padding: 3px 8px; border-radius: 4px; font-size: 11px;">
                    ${escapeInquiryHtml(item.status)}
                </span>
            </td>
            <td>
                <button type="button" class="btn btn-secondary" onclick="openReplyModal('${escapeInquiryHtml(item.id)}')">
                    <i class="fa-solid fa-reply"></i> ${isResolved ? 'Edit Reply' : 'Reply'}
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openReplyModal(id) {
    const inquiry = inquiriesList.find(i => String(i.id) === String(id));
    if (!inquiry) return;

    document.getElementById("reply-inquiry-id").value = inquiry.id;
    document.getElementById("reply-to-email").value = inquiry.email;
    document.getElementById("reply-original-msg").innerText = inquiry.message;
    document.getElementById("admin-response-text").value = inquiry.adminReply || "";

    document.getElementById("reply-modal").style.display = "flex";
}

function closeReplyModal() {
    document.getElementById("reply-modal").style.display = "none";
}

function sendAdminReply(e) {
    e.preventDefault();
    const id = document.getElementById("reply-inquiry-id").value;
    const replyText = document.getElementById("admin-response-text").value.trim();

    const index = inquiriesList.findIndex(i => String(i.id) === String(id));
    if (index !== -1) {
        inquiriesList[index].adminReply = replyText;
        inquiriesList[index].status = "Resolved";
        localStorage.setItem("yama_inquiries_db", JSON.stringify(inquiriesList));
    }

    closeReplyModal();
    renderInquiriesTable();
    showInquiryToast("Reply Saved", "Reply saved and simulated email dispatched to customer.");
}