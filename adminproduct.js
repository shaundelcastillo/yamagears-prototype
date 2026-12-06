const DEFAULT_ADMIN_PRODUCTS = [
    // PRIMARY (MERCHANDISE & APPAREL: IDs 1-20)
    {
        id: 1,
        name: "Yama Gears Trail Jersey MTB",
        nameJa: "Yama Gears トレイルジャージ MTB",
        category: "jersey",
        type: "merch",
        price: 1250,
        stock: 15,
        specs: "Breathable Mesh, Quick-Dry, Japan Fabric",
        specsJa: "通気性メッシュ、速乾性、日本製ファブリック",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/jerseymtb-black.jpg"
    },
    {
        id: 2,
        name: "Yama Gears Trail Jersey MTB",
        nameJa: "Yama Gears トレイルジャージ MTB",
        category: "jersey",
        type: "merch",
        price: 1250,
        stock: 12,
        specs: "Breathable Mesh, Quick-Dry, Japan Fabric",
        specsJa: "通気性メッシュ、速乾性、日本製ファブリック",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/jerseymtb-grey.jpg"
    },
    {
        id: 3,
        name: "Yama Gears Heavyweight Hoodie",
        nameJa: "Yama Gears ヘビーウェイトフーディ",
        category: "hoodie",
        type: "merch",
        price: 1850,
        stock: 8,
        specs: "100% Cotton, Embroidered Mountain Logo",
        specsJa: "コットン100%、マウンテンロゴ刺繍",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/hoodie-black.jpg"
    },
    {
        id: 4,
        name: "Yama Gears Heavyweight Hoodie",
        nameJa: "Yama Gears ヘビーウェイトフーディ",
        category: "hoodie",
        type: "merch",
        price: 1850,
        stock: 10,
        specs: "100% Cotton, Embroidered Mountain Logo",
        specsJa: "コットン100%、マウンテンロゴ刺繍",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/hoodie-green.jpg"
    },
    {
        id: 5,
        name: "Yama Riding Cap",
        nameJa: "Yama ライディングキャップ",
        category: "cap",
        type: "merch",
        price: 650,
        stock: 14,
        specs: "Snapback, Water-Resistant Brim",
        specsJa: "スナップバック、撥水つば",
        image: "images/caps/cap1.jpg"
    },
    {
        id: 6,
        name: "Yama Riding Cap",
        nameJa: "Yama ライディングキャップ",
        category: "cap",
        type: "merch",
        price: 650,
        stock: 11,
        specs: "Snapback, Water-Resistant Brim",
        specsJa: "スナップバック、撥水つば",
        image: "images/caps/cap2.jpg"
    },
    {
        id: 7,
        name: "Yama Checkered Polo",
        nameJa: "Yama チェックポロシャツ",
        category: "polo",
        type: "merch",
        price: 1450,
        stock: 9,
        specs: "Casual Riding Apparel, Durable Stitching",
        specsJa: "カジュアルライディングウェア、高耐久縫製",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/checkered-black.jpg"
    },
    {
        id: 8,
        name: "Yama Checkered Polo",
        nameJa: "Yama チェックポロシャツ",
        category: "polo",
        type: "merch",
        price: 1450,
        stock: 7,
        specs: "Casual Riding Apparel, Durable Stitching",
        specsJa: "カジュアルライディングウェア、高耐久縫製",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/checkered-green.jpg"
    },
    {
        id: 9,
        name: "Yama All-Weather Windbreaker",
        nameJa: "Yama 全天候型ウィンドブレーカー",
        category: "windbreaker",
        type: "merch",
        price: 2100,
        stock: 6,
        specs: "Windproof, Compact Foldable",
        specsJa: "防風仕様、コンパクトに折り畳み可能",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/windbreaker-brown.jpg"
    },
    {
        id: 10,
        name: "Yama All-Weather Windbreaker",
        nameJa: "Yama 全天候型ウィンドブレーカー",
        category: "windbreaker",
        type: "merch",
        price: 2100,
        stock: 6,
        specs: "Windproof, Compact Foldable",
        specsJa: "防風仕様、コンパクトに折り畳み可能",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/windbreaker-gray.jpg"
    },
    {
        id: 11,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 20,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-white/shirt1.jpg"
    },
    {
        id: 12,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 18,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-white/shirt2.jpg"
    },
    {
        id: 13,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 16,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-white/shirt3.jpg"
    },
    {
        id: 14,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 15,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-white/shirt4.jpg"
    },
    {
        id: 15,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 14,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-white/shirt5.jpg"
    },
    {
        id: 16,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 19,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-black/shirt1.jpg"
    },
    {
        id: 17,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 17,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-black/shirt2.jpg"
    },
    {
        id: 18,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 15,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-black/shirt3.jpg"
    },
    {
        id: 19,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 13,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-black/shirt4.jpg"
    },
    {
        id: 20,
        name: "Yama Classic Logo Tshirt",
        nameJa: "Yama クラシックロゴTシャツ",
        category: "tshirt",
        type: "merch",
        price: 750,
        stock: 12,
        specs: "Premium Cotton Blend, EST. 2020 Logo",
        specsJa: "上質コットン混紡、EST. 2020ロゴ",
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        image: "images/tshirts-black/shirt6.jpg"
    },

    // SECONDARY (GEARS / HELMETS, MTB PARTS & COMPLETE BIKES: IDs 21-29)
    {
        id: 21,
        name: "SMITH Mainline Helmet & Goggle Set",
        nameJa: "SMITH Mainline フルフェイスヘルメット＆ゴーグルセット",
        category: "gears",
        type: "bikes",
        price: 22500,
        stock: 3,
        specs: "SMITH Mainline full-face helmet in Size Medium, comes with its original storage bag.",
        specsJa: "SMITH Mainline フルフェイスヘルメット（Mサイズ）、純正収納バッグ付属。",
        image: "images/parts/smith helmet.jpg",
        images: [
            "images/parts/smith helmet1st.jpg",
            "images/parts/smith helmet2nd.jpg",
            "images/parts/smith helmet3rd.jpg"
        ]
    },
    {
        id: 22,
        name: "Fox Speedframe Pro Helmet",
        nameJa: "Fox Speedframe Pro ヘルメット",
        category: "gears",
        type: "bikes",
        price: 20999,
        stock: 4,
        specs: "Adjustable visor, optimized ventilation ports, and extended coverage on the back of the head typical for trail and enduro riding.",
        specsJa: "調整可能なバイザー、最適化されたベンチレーションポート、トレイル＆エンデューロ向けの後頭部拡張カバー。",
        image: "images/parts/fox profame.jpg",
        images: [
            "images/parts/fox profame1st.jpg",
            "images/parts/fox profame2nd.jpg",
            "images/parts/fox profame3rd.jpg"
        ]
    },
    {
        id: 23,
        name: "Yeti Cycles / WTB",
        nameJa: "Yeti Cycles / WTB ギアセット",
        category: "parts",
        type: "bikes",
        price: 20999,
        stock: 2,
        specs: "Yeti Cycles & WTB trail riding parts and accessories set.",
        specsJa: "トレイル＆マウンテンライド向けパーツ・ギアセット。",
        image: "images/parts/yeti cycles.jpg",
        images: [
            "images/parts/yeti cycles1st.jpg",
            "images/parts/yeti cycles2nd.jpg",
            "images/parts/yeti cycles3rd.jpg"
        ]
    },
    {
        id: 24,
        name: "SRAM Code R hydraulic disc brake lever",
        nameJa: "SRAM Code R 油圧ディスクブレーキレバー",
        category: "parts",
        type: "bikes",
        price: 8500,
        stock: 5,
        specs: "Imported Japan Stock, 4-Piston.",
        specsJa: "日本国内在庫輸入品、4ピストン仕様。",
        image: "images/parts/trp evo.jpg",
        images: [
            "images/parts/trp evo.jpg",
            "images/parts/trp evo1st.jpg",
            "images/parts/trp evo2nd.jpg"
        ]
    },
    {
        id: 25,
        name: "Rocky Mountain Altitude ALLOY",
        nameJa: "Rocky Mountain Altitude ALLOY フレームセット",
        category: "parts",
        type: "bikes",
        price: 58000,
        stock: 2,
        specs: "Full Suspension Alloy Frame, Rear Shock Included, Boost 148 Spacing",
        specsJa: "フルサスペンション・アルミフレーム、リアショック付属、Boost 148規格",
        image: "images/parts/rocky mountain.jpg"
    },
    {
        id: 26,
        name: "TR 11 Bro",
        nameJa: "TR 11 Bro ダウンヒルフレーム",
        category: "parts",
        type: "bikes",
        price: 74000,
        stock: 1,
        specs: "Transition Downhill Frame w/ headset",
        specsJa: "Transition ダウンヒルフレーム（ヘッドセット付属）",
        image: "images/bikes/tr11bro.jpg",
        images: [
            "images/bikes/tr11bro1st.jpg",
            "images/bikes/tr11bro2nd.jpg",
            "images/bikes/tr11bro3rd.jpg"
        ]
    },
    {
        id: 27,
        name: "Bold Linkin 150 Pro Carbon",
        nameJa: "Bold Linkin 150 Pro カーボン",
        category: "bikes",
        type: "bikes",
        price: 138000,
        stock: 2,
        specs: "SRAM 1x12 Speed, Öhlins Air Suspension, SRAM Code R Brakes, Medium",
        specsJa: "SRAM 1x12速、Öhlins エアサスペンション、SRAM Code R ブレーキ、Mサイズ",
        image: "images/bikes/bold linkin.jpg",
        images: [
            "images/bikes/Bold Linkin1st.jpg",
            "images/bikes/bold linkin2nd.jpg",
            "images/bikes/bold linkin3rd.jpg"
        ]
    },
    {
        id: 28,
        name: "Trek Slash 8",
        nameJa: "Trek Slash 8 エンデューロMTB",
        category: "bikes",
        type: "bikes",
        price: 200000,
        stock: 0,
        specs: "Aggressive long-travel enduro bike built to conquer high-speed downhill trails and rough technical terrain.",
        specsJa: "高速ダウンヒルや過酷なテクニカル地形を走破するために設計されたロングトラベル・エンデューロバイク。",
        image: "images/bikes/trek.jpg",
        images: [
            "images/bikes/trek1st.jpg",
            "images/bikes/trek2nd.jpg",
            "images/bikes/trek3rd.jpg"
        ]
    },
    {
        id: 29,
        name: "Specialized Stumpjumper Evo alloy",
        nameJa: "Specialized Stumpjumper Evo アロイ",
        category: "bikes",
        type: "bikes",
        price: 250000,
        stock: 1,
        specs: "Versatile all-mountain trail bike with adjustable geometry, engineered for smooth climbing and aggressive descents.",
        specsJa: "ジオメトリ調整機能を備えた万能オールマウンテン・トレイルバイク。スムーズな登坂と攻める下りを両立。",
        image: "images/bikes/specialized.jpg",
        images: [
            "images/bikes/specialized1st.jpg",
            "images/bikes/specialized2nd.jpg",
            "images/bikes/specialized3rd.jpg"
        ]
    }
];

const CATALOG_SYNC_VERSION = "v7_no_image_url_field";

function syncCatalogWithStorefront() {
    const syncVersion = localStorage.getItem("yama_products_sync_ver");
    const rawSaved = localStorage.getItem("yama_products_db");

    if (syncVersion !== CATALOG_SYNC_VERSION) {
        let existingCustom = [];
        if (rawSaved) {
            try {
                const parsed = JSON.parse(rawSaved);
                if (Array.isArray(parsed)) {
                    const defaultIds = new Set(DEFAULT_ADMIN_PRODUCTS.map(p => p.id));
                    existingCustom = parsed.filter(p => !defaultIds.has(p.id));
                }
            } catch (_) {
                existingCustom = [];
            }
        }

        const synced = [...DEFAULT_ADMIN_PRODUCTS, ...existingCustom];
        localStorage.setItem("yama_products_db", JSON.stringify(synced));
        localStorage.setItem("yama_products_sync_ver", CATALOG_SYNC_VERSION);
        return synced;
    }

    if (!rawSaved) {
        localStorage.setItem("yama_products_db", JSON.stringify(DEFAULT_ADMIN_PRODUCTS));
        return DEFAULT_ADMIN_PRODUCTS;
    }

    try {
        const parsed = JSON.parse(rawSaved);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
        }
    } catch (_) {}

    localStorage.setItem("yama_products_db", JSON.stringify(DEFAULT_ADMIN_PRODUCTS));
    return DEFAULT_ADMIN_PRODUCTS;
}

function escapeAdminHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

let productCatalog = syncCatalogWithStorefront();

document.addEventListener("DOMContentLoaded", () => {
    productCatalog = syncCatalogWithStorefront();
    filterProducts();

    window.addEventListener("click", (e) => {
        const modal = document.getElementById("product-modal");
        if (e.target === modal) closeModal();
    });
});

// Toggle Size Field visibility based on product type selection
function toggleSizeField() {
    const typeSelect = document.getElementById("prod-type");
    const sizesContainer = document.getElementById("sizes-container");

    if (!typeSelect || !sizesContainer) return;

    if (typeSelect.value === "merch") {
        sizesContainer.style.display = "block";
    } else {
        sizesContainer.style.display = "none";
        document.getElementById("prod-sizes").value = "";
    }
}

// Render Product Table Data
function renderProductTable(items) {
    const tbody = document.getElementById("product-table-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (items.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">No products found.</td></tr>`;
        return;
    }

    items.forEach(p => {
        const tr = document.createElement("tr");
        const isStock = (p.stock ?? 0) > 0;
        const sizeDisplay = p.sizes && p.sizes.length > 0
            ? `<br><small style="color:#f39c12;">Sizes: ${escapeAdminHtml(p.sizes.join(', '))}</small>`
            : '';
        const safeName = escapeAdminHtml(p.name);
        const safeSpecs = escapeAdminHtml(p.specs);
        const safeImg = escapeAdminHtml(p.image || "images/jerseymtb-black.jpg");

        tr.innerHTML = `
            <td>
                <img src="${safeImg}" class="img-thumb" alt="${safeName}" onerror="this.onerror=null; this.src='images/jerseymtb-black.jpg';">
            </td>
            <td>
                <strong>${safeName}</strong>${sizeDisplay}<br>
                <small style="color:var(--text-muted);">${safeSpecs}</small>
            </td>
            <td>
                <span class="badge ${p.type === 'merch' ? 'badge-merch' : 'badge-bikes'}">
                    ${p.type === 'merch' ? 'PRIMARY' : 'SECONDARY'}
                </span>
            </td>
            <td>${escapeAdminHtml(p.category ? p.category.toUpperCase() : 'GENERAL')}</td>
            <td>₱${Number(p.price || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</td>
            <td>
                <span class="badge ${isStock ? 'badge-stock' : 'badge-out'}">
                    ${isStock ? `${p.stock} in stock` : 'Out of Stock'}
                </span>
            </td>
            <td>
                <button class="btn btn-secondary" onclick="openEditModal(${p.id})"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-danger" onclick="deleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Live Search & Filter Logic
function filterProducts() {
    productCatalog = syncCatalogWithStorefront();

    const queryInput = document.getElementById("search-input");
    const query = queryInput ? queryInput.value.toLowerCase() : "";

    const typeSelect = document.getElementById("type-filter");
    const selectedType = typeSelect ? typeSelect.value : "all";

    const catSelect = document.getElementById("category-filter");
    const selectedCategory = catSelect ? catSelect.value : "all";

    const filtered = productCatalog.filter(p => {
        const matchesQuery = (p.name || "").toLowerCase().includes(query) || (p.specs || "").toLowerCase().includes(query);
        const matchesType = selectedType === 'all' || p.type === selectedType;
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;

        return matchesQuery && matchesType && matchesCategory;
    });

    renderProductTable(filtered);
}

// Modal Toggle Functions
function openAddModal() {
    document.getElementById("modal-title").innerText = "Add New Product";
    document.getElementById("product-form").reset();
    document.getElementById("prod-id").value = "";
    document.getElementById("prod-type").value = "merch";
    document.getElementById("prod-sizes").value = "S, M, L, XL, 2XL, 3XL";

    toggleSizeField();
    document.getElementById("product-modal").style.display = "flex";
}

function openEditModal(id) {
    const product = productCatalog.find(p => p.id === id);
    if (!product) return;

    document.getElementById("prod-id").value = product.id;
    document.getElementById("prod-name").value = product.name;
    document.getElementById("prod-type").value = product.type;
    document.getElementById("prod-category").value = product.category;
    document.getElementById("prod-price").value = product.price;
    document.getElementById("prod-stock").value = product.stock ?? 10;
    document.getElementById("prod-specs").value = product.specs;

    document.getElementById("prod-sizes").value = product.sizes ? product.sizes.join(", ") : "";

    toggleSizeField();

    document.getElementById("modal-title").innerText = "Edit Product";
    document.getElementById("product-modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("product-modal").style.display = "none";
}

// Form Submission (Add / Update)
function handleFormSubmit(e) {
    e.preventDefault();

    const id = document.getElementById("prod-id").value;
    const name = document.getElementById("prod-name").value.trim();
    const type = document.getElementById("prod-type").value;
    const category = document.getElementById("prod-category").value;
    const price = parseFloat(document.getElementById("prod-price").value);
    const stock = parseInt(document.getElementById("prod-stock").value, 10);
    const specs = document.getElementById("prod-specs").value.trim();

    let sizes = [];
    if (type === "merch") {
        const sizesInput = document.getElementById("prod-sizes").value.trim();
        sizes = sizesInput ? sizesInput.split(",").map(s => s.trim()).filter(s => s !== "") : [];
    }

    if (id) {
        const index = productCatalog.findIndex(p => p.id == id);
        if (index !== -1) {
            productCatalog[index] = {
                ...productCatalog[index],
                id: parseInt(id, 10),
                name,
                type,
                category,
                price,
                stock,
                specs,
                image: productCatalog[index].image || "images/jerseymtb-black.jpg",
                sizes
            };
        }
    } else {
        const newProduct = {
            id: Date.now(),
            name,
            type,
            category,
            price,
            stock,
            specs,
            image: "images/jerseymtb-black.jpg",
            sizes
        };
        productCatalog.push(newProduct);
    }

    saveAndRefresh();
    closeModal();
}

// Delete Action
function deleteProduct(id) {
    const product = productCatalog.find(p => p.id === id);
    if (!product) return;

    productCatalog = productCatalog.filter(p => p.id !== id);
    saveAndRefresh();

    showAdminToast("Product Removed", `${product.name} has been removed from inventory.`);
}

// Synchronize with Local Storage and Update UI
function saveAndRefresh() {
    localStorage.setItem("yama_products_db", JSON.stringify(productCatalog));
    localStorage.setItem("yama_products_sync_ver", CATALOG_SYNC_VERSION);
    filterProducts();
}

// Custom Admin Toast Notification Helper
function showAdminToast(title, message) {
    let toast = document.getElementById("admin-toast-notification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "admin-toast-notification";
        toast.style.cssText = `
            position: fixed; bottom: 30px; right: 30px; background: #1a1a1a; color: #fff;
            padding: 16px 20px; border-radius: 8px; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            display: flex; align-items: center; gap: 14px; z-index: 99999;
            transform: translateY(120px); opacity: 0; transition: transform 0.3s ease, opacity 0.3s ease;
            border-left: 5px solid #dc3545; border: 1px solid #333;
        `;
        toast.innerHTML = `
            <i class="fa-solid fa-triangle-exclamation" style="font-size: 22px; color: #dc3545;"></i>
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