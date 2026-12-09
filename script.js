const DEFAULT_STORE_PRODUCTS = [
    // PRIMARY PRODUCTS: Apparel & Merchandise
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

    // SECONDARY PRODUCTS: Gears, MTB Parts & Complete Bikes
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

function loadStoreProducts() {
    try {
        const raw = localStorage.getItem("yama_products_db");
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch (_) {}
    return DEFAULT_STORE_PRODUCTS;
}

function getAvailableStockForProduct(product) {
    if (!product) return 0;
    const latest = loadStoreProducts().find(p => String(p.id) === String(product.id));
    const rawStock = latest && typeof latest.stock === "number" ? latest.stock : product.stock;
    return typeof rawStock === "number" ? Math.max(0, rawStock) : 99;
}

function getSoldOutLabel() {
    return currentLang === "ja" ? "売り切れ" : "Sold Out";
}

function deductOrderedStock(orderedItems) {
    const currentDb = loadStoreProducts();
    let changed = false;

    orderedItems.forEach(ordered => {
        const qtyToDeduct = Math.max(0, parseInt(ordered.quantity ?? ordered.qty ?? 1, 10) || 1);
        const target = currentDb.find(p => String(p.id) === String(ordered.id));
        if (target && typeof target.stock === "number") {
            target.stock = Math.max(0, target.stock - qtyToDeduct);
            changed = true;
        }
    });

    if (changed) {
        localStorage.setItem("yama_products_db", JSON.stringify(currentDb));
    }
    products = loadStoreProducts();
}

let products = loadStoreProducts();

const translations = {
    en: {
        toggleLabel: "日本語",
        announcement: 'Direct Cross-Border Shipping: <strong>Japan to Philippines</strong> | Real-Time Order Tracking Available',
        navHome: "Home",
        navProducts: "Products",
        primaryMerchHeader: "PRIMARY: MERCHANDISE",
        catTshirt: "Tshirt",
        catJersey: "Jersey MTB",
        catCap: "Cap",
        catHoodie: "Hoodie",
        catPolo: "Checkered Polo",
        catWindbreaker: "Windbreaker",
        catGears: "Gears",
        secondaryHardwareHeader: "SECONDARY: HARDWARE",
        catParts: "MTB Parts",
        catBikes: "Bikes",
        navTrack: "Track Order",
        navContact: "Inquiry / Contact",
        heroTag: "NEW COLLECTION 2026",
        heroTitle: "RIDE IN STYLE. DEFINED BY YAMA GEARS.",
        heroSubtitle: "Official Apparel, Trail Merchandise, & Premium Japan Import Mountain Bikes.",
        exploreMerch: "EXPLORE MERCHANDISE",
        viewBikes: "VIEW BIKES & PARTS",
        catEyebrow: "CURATED LINEUPS",
        featuredCategories: "FEATURED CATEGORIES",
        catSubtitle: "Our official riding apparel and gear lineups",
        catSubJersey: "Trail & Enduro",
        catTitleJersey: "MTB JERSEYS",
        catSubHoodie: "Everyday & Layering",
        catTitleHoodie: "HOODIES & POLOS",
        catSubCap: "Headwear & Gear",
        catTitleCap: "CAPS & ACCESSORIES",
        catSubBikes: "Direct from Japan",
        catTitleBikes: "JAPAN IMPORT BIKES",
        productCatalog: "PRODUCT CATALOG",
        tabAll: "All Products",
        tabMerch: "Merchandise (Primary)",
        tabBikes: "Bikes & Parts (Secondary)",
        trackBannerTitle: "HAVING ORDERS IN TRANSIT FROM JAPAN?",
        trackBannerDesc: "Enter your tracking number below to check shipment updates without waiting for social media responses.",
        bannerTrackPlaceholder: "Enter Order ID (e.g., YG-8821)",
        trackStatusBtn: "TRACK STATUS",
        trackPageTitle: "ORDER STATUS TRACKING",
        trackPageSubtitle: "Real-time updates on Japan-to-Philippines transit",
        orderRefLabel: "Order Reference ID:",
        trackInputPlaceholder: "e.g. YG-1024",
        searchOrderBtn: "Search Order",
        contactHeading: "SUBMIT INQUIRY OR ORDER REQUEST",
        contactSubtitle: "Avoid delay by submitting your request directly into our system",
        contactNameLabel: "Full Name",
        contactNamePlaceholder: "Juan Dela Cruz",
        contactEmailLabel: "Contact Number / Email",
        contactEmailPlaceholder: "0917XXXXXXX or name@email.com",
        contactTypeLabel: "Inquiry Type",
        inquiryOptMerch: "Merchandise Sizing / Availability",
        inquiryOptBikes: "Bike / MTB Parts Specs Request",
        inquiryOptShipping: "Shipping / Order Status Update",
        inquiryOptPayment: "Credit Card Payment Concern",
        contactMessageLabel: "Message / Order Details",
        contactMessagePlaceholder: "State product specifications, sizes, or questions here...",
        contactSubmitBtn: "Submit Request",
        footerBrandDesc: "Official Store Operations & Fulfillment System. Shipping Direct from Japan to the Philippines.",
        footerQuickLinks: "Quick Links",
        footerLinkMerch: "Apparel & Merch",
        footerLinkBikes: "MTB Parts & Bikes",
        footerLinkTrack: "Order Tracking",
        footerLinkContact: "Inquiry Form",
        footerPolicies: "Store Policies",
        footerPaymentOptions: "Payment Options",
        footerPayCard: "Credit / Debit Cards Integration Supported",
        footerPayPickup: "Actual Store Pick-up Options Available",
        footerCopyright: "© 2026 Yama Gears. System Prototype for Benedicto College Capstone Presentation.",
        searchPlaceholder: "Search products...",
        badgeMerch: "PRIMARY: MERCH",
        badgeBikes: "SECONDARY: HARDWARE",
        quickView: "Quick View",
        vendorMerch: "YAMA GEARS APPAREL",
        vendorBikes: "YAMA GEARS HARDWARE",
        taxIncluded: "Tax included.",
        sizeLabel: "Size",
        selectSizeLabel: "Select Size",
        quantityLabel: "Quantity",
        skuLabel: "SKU",
        availabilityNote: "Please chat or check order tracking to confirm stock availability.",
        soldOutStatus: "Out of Stock / Sold Out",
        addToCart: "Add to cart",
        addToCartCap: "Add to Cart",
        payWith: "Pay with",
        specsHeading: "SPECIFICATIONS:",
        noSpecs: "No specifications listed.",
        productNotFound: "Product not found.",
        reviewsCount: "0 Reviews",
        stockOnWay: "Inventory on the way",
        warrantyLabel: "Warranty:",
        warrantyText: "1-Year Manufacturer Warranty",
        learnMore: "Learn More",
        selectSizeTitle: "Select a Size",
        selectSizeBodyQv: "Please choose a size before adding to your order.",
        selectSizeBodyPdp: "Please choose a size before continuing.",
        addedToCartTitle: "Added to Cart",
        addedToCartBody: "{qty} x {name}{size} added to your order.",
        singleAddedBody: "{name} added to your order.",
        sizeSuffix: " (Size: {size})",
        enterValidRef: "Please enter a valid Order Reference ID.",
        orderStatusFor: "Order Status for Ref: {ref}",
        statusInTransit: "In Transit (Japan to Philippines)",
        estArrival: "Estimated Arrival: 3-5 Business Days",
        reinforcedNote: "Handled with reinforced protective packaging.",
        yourCart: "Your cart",
        continueShopping: "Continue shopping",
        cartEmpty: "Your cart is currently empty.",
        startShopping: "Start Shopping",
        colProduct: "Product",
        colQuantity: "Quantity",
        colTotal: "Total",
        removeBtn: "Remove",
        sizeInline: "Size: {size}",
        estimatedTotal: "Estimated total",
        cartTaxNote: "Taxes, discounts and shipping calculated at checkout.",
        checkoutBtn: "Check out",
        returnToCart: "Return to cart",
        secureCheckout: "Secure Checkout",
        contactSection: "Contact",
        emailPlaceholder: "Email",
        newsletterLabel: "Email me with news and offers",
        deliverySection: "Delivery",
        countryRegionLabel: "Country/Region",
        countryPhilippines: "Philippines",
        countryJapan: "Japan",
        firstNamePlaceholder: "First name",
        lastNamePlaceholder: "Last name",
        addressPlaceholder: "Address",
        aptPlaceholder: "Apartment, suite, etc. (optional)",
        barangayPlaceholder: "Barangay",
        postalPlaceholder: "Postal code",
        cityPlaceholder: "City",
        prefecturePlaceholder: "Prefecture",
        phonePlaceholder: "Phone",
        phoneOptionalPlaceholder: "Phone (optional)",
        paymentSection: "Payment",
        paymentEncryptedNote: "All transactions are secure and encrypted.",
        payPayPal: "PayPal",
        payPayPalDesc: "You'll be redirected to PayPal to complete your purchase.",
        payPayMongo: "Secure Payments via PayMongo",
        payPayMongoDesc: "Pay securely using credit card, debit card, or e-wallets through PayMongo gateway.",
        payCod: "Cash on Delivery (COD)",
        payCodDesc: "Great news! Yama Gears offers Cash on Delivery. Pay in cash when your order arrives at your doorstep.",
        payBank: "Bank Deposit",
        payBankDesc: "Transfer funds directly to our BPI or BDO official corporate accounts.",
        payStore: "Cash Payment at Store",
        payStoreDesc: "Pay cash upon pickup at our official Yama Gears location.",
        payGcash: "GCash",
        payGcashDesc: "Send direct payment to <strong>09XX-XXX-XXXX (Yama Gears)</strong> and upload reference.",
        billingSection: "Billing address",
        billingSame: "Same as shipping address",
        billingDiff: "Use a different billing address",
        completeOrderBtn: "Complete order",
        subtotalLabel: "Subtotal",
        shippingLabel: "Shipping",
        estimatedTaxesLabel: "Estimated taxes",
        totalLabel: "Total",
        itemRemovedTitle: "Item Removed",
        itemRemovedBody: "{name} removed from cart.",
        orderPlacedTitle: "Order Placed Successfully!",
        orderPlacedBody: "Tracking ID: {id} via {method}",
        receiptTitle: "Official Order Receipt",
        refIdLabel: "Ref ID:",
        customerDeliveryHeading: "Customer & Delivery",
        billingAddressHeading: "Billing Address ({country})",
        billingSameSummary: "Same as shipping address",
        paymentTrackingHeading: "Payment & Tracking",
        methodLabel: "Method:",
        statusLabel: "Status:",
        statusConfirmed: "Confirmed",
        useRefTrackNote: "Use Ref ID <strong>{id}</strong> to track your order.",
        itemsOrderedHeading: "Items Ordered",
        qtyShort: "Qty:",
        estimatedTaxesCap: "Estimated Taxes",
        totalPaidLabel: "Total Paid",
        printReceiptBtn: "Print Receipt",
        missingInfoTitle: "Missing Information",
        missingInfoBody: "Please provide your email and message before sending.",
        inquirySentTitle: "Inquiry Sent!",
        inquirySentBody: "Your message has been sent to Yama Gears staff. We will reply via email shortly.",
        policyTermsTitle: "Terms & Conditions",
        policyTermsIntro: "Welcome to Yama Gears. By placing an order on our platform, you agree to the following terms:",
        policyTerms1: "<strong>Prices & Stock:</strong> Prices and availability of hardware (frames, brakes) and merchandise are subject to change without prior notice.",
        policyTerms2: "<strong>Order Accuracy:</strong> Customers are responsible for verifying correct sizing (e.g., helmet size, frame size) before completing purchase.",
        policyTerms3: "<strong>Payment:</strong> Orders are processed upon confirmation of payment via GCash, Maya, or cash on delivery/pickup.",
        policyWarrantyTitle: "Warranty Policy",
        policyWarrantyIntro: "Yama Gears stands by the quality of our MTB hardware and apparel:",
        policyWarranty1: "<strong>Bicycles & Frames (Hardware):</strong> Covered by a 1-Year Limited Manufacturer Warranty against factory defects. Crash damage or improper installation is excluded.",
        policyWarranty2: "<strong>Components & Brakes:</strong> 6-Month Warranty against hydraulic leaks or mechanical failure under normal riding conditions.",
        policyWarranty3: "<strong>Apparel & Merch:</strong> 7-Day Replacement Policy for manufacturing defects (stitching, zippers) provided items are unworn with original tags intact.",
        policyCancelTitle: "Cancellation & Returns",
        policyCancelIntro: "Our cancellation and return procedures are outlined below:",
        policyCancel1: "<strong>Order Cancellation:</strong> Orders can be cancelled free of charge within 2 hours of placement, provided they have not been dispatched for shipping.",
        policyCancel2: "<strong>Returns & Exchanges:</strong> Returns are accepted within 7 days of receipt for unused items in original packaging.",
        policyCancel3: "<strong>Refund Processing:</strong> Approved refunds will be processed via original payment method (GCash/Maya) within 3-5 business days."
    },
    ja: {
        toggleLabel: "EN",
        announcement: '日本からフィリピンへ直送 | リアルタイム注文追跡に対応',
        navHome: "ホーム",
        navProducts: "商品一覧",
        primaryMerchHeader: "メイン：アパレル・グッズ",
        catTshirt: "Tシャツ",
        catJersey: "MTBジャージ",
        catCap: "キャップ",
        catHoodie: "フーディ",
        catPolo: "チェックポロ",
        catWindbreaker: "ウィンドブレーカー",
        catGears: "ギア・プロテクター",
        secondaryHardwareHeader: "バイク・パーツ",
        catParts: "MTBパーツ",
        catBikes: "完成車・フレーム",
        navTrack: "注文追跡",
        navContact: "お問い合わせ",
        heroTag: "2026年 新コレクション",
        heroTitle: "RIDE IN STYLE. DEFINED BY YAMA GEARS.",
        heroSubtitle: "公式ライディングウェア、トレイルギア、厳選された日本輸入マウンテンバイク。",
        exploreMerch: "アパレル・ギアを見る",
        viewBikes: "バイク・パーツを見る",
        catEyebrow: "厳選ラインナップ",
        featuredCategories: "注目カテゴリー",
        catSubtitle: "公式ライディングアパレルとギアのラインナップ",
        catSubJersey: "トレイル＆エンデューロ",
        catTitleJersey: "MTBジャージ",
        catSubHoodie: "普段使い＆レイヤリング",
        catTitleHoodie: "フーディ＆ポロ",
        catSubCap: "ヘッドウェア＆ギア",
        catTitleCap: "キャップ＆アクセサリー",
        catSubBikes: "日本から直送",
        catTitleBikes: "日本輸入バイク",
        productCatalog: "商品カタログ",
        tabAll: "すべての商品",
        tabMerch: "アパレル・ギア（メイン）",
        tabBikes: "バイク・パーツ",
        trackBannerTitle: "日本からの輸送中ご注文はおありますか？",
        trackBannerDesc: "SNSの返信を待たずに、追跡番号を入力して最新の配送状況を確認できます。",
        bannerTrackPlaceholder: "注文IDを入力（例：YG-8821）",
        trackStatusBtn: "配送状況を確認",
        trackPageTitle: "注文状況トラッキング",
        trackPageSubtitle: "日本からフィリピンへの輸送状況をリアルタイムで確認",
        orderRefLabel: "注文参照ID：",
        trackInputPlaceholder: "例：YG-1024",
        searchOrderBtn: "注文を検索",
        contactHeading: "お問い合わせ・ご注文リクエスト送信",
        contactSubtitle: "システムへ直接送信することでスムーズにご案内できます",
        contactNameLabel: "お名前（フルネーム）",
        contactNamePlaceholder: "山田 太郎 / Juan Dela Cruz",
        contactEmailLabel: "連絡先電話番号 / メールアドレス",
        contactEmailPlaceholder: "0917XXXXXXX または name@email.com",
        contactTypeLabel: "お問い合わせ種別",
        inquiryOptMerch: "アパレル・グッズのサイズ／在庫確認",
        inquiryOptBikes: "バイク／MTBパーツのスペック問い合わせ",
        inquiryOptShipping: "配送状況／注文ステータスの確認",
        inquiryOptPayment: "クレジットカード決済に関するご相談",
        contactMessageLabel: "メッセージ・ご注文詳細",
        contactMessagePlaceholder: "ご希望の製品仕様、サイズ、ご質問内容をご記入ください...",
        contactSubmitBtn: "リクエストを送信",
        footerBrandDesc: "公式ストア運用・フルフィルメントシステム。日本からフィリピンへ直送。",
        footerQuickLinks: "クイックリンク",
        footerLinkMerch: "アパレル＆グッズ",
        footerLinkBikes: "MTBパーツ＆バイク",
        footerLinkTrack: "注文追跡",
        footerLinkContact: "お問い合わせフォーム",
        footerPolicies: "ストアポリシー",
        footerPaymentOptions: "お支払い方法",
        footerPayCard: "クレジットカード／デビットカード決済対応",
        footerPayPickup: "店舗受け取りオプション対応",
        footerCopyright: "© 2026 Yama Gears. Benedicto College 卒業制作システムプロトタイプ",
        searchPlaceholder: "商品を検索...",
        badgeMerch: "メイン：アパレル・ギア",
        badgeBikes: "バイク・パーツ",
        quickView: "クイックビュー",
        vendorMerch: "YAMA GEARS アパレル",
        vendorBikes: "YAMA GEARS バイク・パーツ",
        taxIncluded: "税込価格",
        sizeLabel: "サイズ",
        selectSizeLabel: "サイズを選択",
        quantityLabel: "数量",
        skuLabel: "商品コード（SKU）",
        availabilityNote: "在庫状況はチャットまたは注文追跡にてご確認ください。",
        soldOutStatus: "売り切れ（在庫なし）",
        addToCart: "カートに追加",
        addToCartCap: "カートに追加",
        payWith: "お支払い：",
        specsHeading: "仕様・スペック：",
        noSpecs: "仕様の記載はありません。",
        productNotFound: "商品が見つかりませんでした。",
        reviewsCount: "0件のレビュー",
        stockOnWay: "入荷・輸送中",
        warrantyLabel: "保証：",
        warrantyText: "1年間メーカー保証",
        learnMore: "詳細を見る",
        selectSizeTitle: "サイズを選択してください",
        selectSizeBodyQv: "カートに追加する前にサイズを選択してください。",
        selectSizeBodyPdp: "続行する前にサイズを選択してください。",
        addedToCartTitle: "カートに追加しました",
        addedToCartBody: "{name}{size} × {qty} をカートに追加しました。",
        singleAddedBody: "{name} をカートに追加しました。",
        sizeSuffix: "（サイズ：{size}）",
        enterValidRef: "有効な注文参照IDを入力してください。",
        orderStatusFor: "注文状況（参照ID：{ref}）",
        statusInTransit: "輸送中（日本 → フィリピン）",
        estArrival: "到着予定：3〜5営業日",
        reinforcedNote: "強化保護梱包にて丁寧にお取り扱いしています。",
        yourCart: "ショッピングカート",
        continueShopping: "買い物を続ける",
        cartEmpty: "カートは現在空です。",
        startShopping: "商品を見る",
        colProduct: "商品",
        colQuantity: "数量",
        colTotal: "合計",
        removeBtn: "削除",
        sizeInline: "サイズ：{size}",
        estimatedTotal: "お見積り合計",
        cartTaxNote: "税金・割引・送料はチェックアウト時に計算されます。",
        checkoutBtn: "レジへ進む",
        returnToCart: "カートに戻る",
        secureCheckout: "セキュアチェックアウト",
        contactSection: "連絡先",
        emailPlaceholder: "メールアドレス",
        newsletterLabel: "最新情報やお得なオファーをメールで受け取る",
        deliverySection: "お届け先",
        countryRegionLabel: "国 / 地域",
        countryPhilippines: "フィリピン",
        countryJapan: "日本",
        firstNamePlaceholder: "名",
        lastNamePlaceholder: "姓",
        addressPlaceholder: "住所（番地など）",
        aptPlaceholder: "建物名・部屋番号など（任意）",
        barangayPlaceholder: "バランガイ（Barangay）",
        postalPlaceholder: "郵便番号",
        cityPlaceholder: "市区町村",
        prefecturePlaceholder: "都道府県",
        phonePlaceholder: "電話番号",
        phoneOptionalPlaceholder: "電話番号（任意）",
        paymentSection: "お支払い方法",
        paymentEncryptedNote: "すべての取引は安全に暗号化されて処理されます。",
        payPayPal: "PayPal",
        payPayPalDesc: "購入を完了するためPayPalの画面に移動します。",
        payPayMongo: "PayMongo決済（クレジットカード・電子マネー）",
        payPayMongoDesc: "PayMongo決済ゲートウェイを通じてクレジットカード、デビットカード、各種電子マネーでお支払いいただけます。",
        payCod: "代金引換（COD）",
        payCodDesc: "商品のお受け取り時に現金でお支払いいただけます。",
        payBank: "銀行振込",
        payBankDesc: "BPIまたはBDOの公式法人指定口座へ直接お振込みください。",
        payStore: "店頭現金払い",
        payStoreDesc: "Yama Gearsの店舗で商品受け取り時に現金でお支払いいただけます。",
        payGcash: "GCash",
        payGcashDesc: "<strong>09XX-XXX-XXXX (Yama Gears)</strong> へ送金し、参照番号をご入力ください。",
        billingSection: "請求先住所",
        billingSame: "お届け先住所と同じ",
        billingDiff: "別の請求先住所を使用する",
        completeOrderBtn: "注文を確定する",
        subtotalLabel: "小計",
        shippingLabel: "送料",
        estimatedTaxesLabel: "推定税金",
        totalLabel: "合計",
        itemRemovedTitle: "商品を削除しました",
        itemRemovedBody: "{name} をカートから削除しました。",
        orderPlacedTitle: "ご注文が完了しました！",
        orderPlacedBody: "追跡ID：{id}（決済方法：{method}）",
        receiptTitle: "公式ご注文明細書（レシート）",
        refIdLabel: "参照ID：",
        customerDeliveryHeading: "お客様情報・お届け先",
        billingAddressHeading: "請求先住所（{country}）",
        billingSameSummary: "請求先：お届け先住所と同じ",
        paymentTrackingHeading: "お支払い・注文追跡",
        methodLabel: "お支払い方法：",
        statusLabel: "ステータス：",
        statusConfirmed: "確定済み",
        useRefTrackNote: "注文状況の確認には参照ID <strong>{id}</strong> をご利用ください。",
        itemsOrderedHeading: "ご注文商品",
        qtyShort: "数量：",
        estimatedTaxesCap: "推定税金",
        totalPaidLabel: "お支払い合計",
        printReceiptBtn: "明細書を印刷",
        missingInfoTitle: "入力内容が不足しています",
        missingInfoBody: "送信する前にメールアドレスとメッセージを入力してください。",
        inquirySentTitle: "お問い合わせを送信しました！",
        inquirySentBody: "Yama Gearsスタッフへメッセージを送信しました。折り返しメールでご連絡いたします。",
        policyTermsTitle: "利用規約",
        policyTermsIntro: "Yama Gearsへようこそ。当ストアでご注文いただく際は、以下の規約に同意したものとみなされます：",
        policyTerms1: "<strong>価格と在庫：</strong>フレームやブレーキなどのパーツ類、アパレル商品の価格および在庫状況は予告なく変更される場合があります。",
        policyTerms2: "<strong>ご注文内容の確認：</strong>ご購入前にヘルメットやフレームなどのサイズ・仕様を十分にご確認ください。",
        policyTerms3: "<strong>お支払い：</strong>GCash、Maya、または代金引換・店頭払いの確認後に注文処理が行われます。",
        policyWarrantyTitle: "保証ポリシー",
        policyWarrantyIntro: "Yama GearsはMTBパーツおよびライディングウェアの品質を保証します：",
        policyWarranty1: "<strong>自転車・フレーム（ハードウェア）：</strong>製造上の初期不良に対し1年間の限定メーカー保証が適用されます（転倒・クラッシュや誤組付けによる損傷は対象外）。",
        policyWarranty2: "<strong>コンポーネント・ブレーキ：</strong>通常の走行条件下でのオイル漏れや機械的不具合に対し6ヶ月保証が適用されます。",
        policyWarranty3: "<strong>アパレル・グッズ：</strong>縫製やファスナーなどの製造不良については、未使用かつタグ付きのまま到着後7日以内に交換対応いたします。",
        policyCancelTitle: "キャンセル・返品ポリシー",
        policyCancelIntro: "キャンセルおよび返品の手続きは以下の通りです：",
        policyCancel1: "<strong>注文キャンセル：</strong>発送手続き前であれば、ご注文後2時間以内は無料でキャンセル可能です。",
        policyCancel2: "<strong>返品・交換：</strong>未使用かつ元の梱包状態の商品に限り、商品到着後7日以内に返品を受け付けます。",
        policyCancel3: "<strong>返金処理：</strong>承認された返金は、ご利用のお支払い方法（GCash / Maya）にて3〜5営業日以内に処理されます。"
    }
};

// Base prices in `products` stay in PHP.
// Switching to Japanese ("ja") converts and displays prices in JPY ("¥").
const PHP_TO_JPY_RATE = 2.6;
const SHIPPING_FEE_PHP = 250;
const TAX_RATE = 0.12;

let currentLang = localStorage.getItem("yg_lang") === "ja" ? "ja" : "en";
let activeCategoryFilter = "all";

function getActiveCurrency() {
    return currentLang === "ja" ? "JPY" : "PHP";
}

function convertFromPhp(phpAmount) {
    const amount = Number(phpAmount) || 0;
    if (getActiveCurrency() === "JPY") {
        return Math.round(amount * PHP_TO_JPY_RATE);
    }
    return amount;
}

function formatPrice(phpAmount, currencyCode = getActiveCurrency()) {
    const amount = Number(phpAmount) || 0;
    if (currencyCode === "JPY") {
        const jpy = Math.round(amount * PHP_TO_JPY_RATE);
        return `¥${jpy.toLocaleString("ja-JP")}`;
    }
    return `₱${amount.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
}

function formatPriceWithCode(phpAmount, currencyCode = getActiveCurrency()) {
    const formatted = formatPrice(phpAmount, currencyCode);
    return currencyCode === "JPY" ? `${formatted} JPY` : `${formatted} PHP`;
}

function t(key, vars = {}) {
    const dict = translations[currentLang] || translations.en;
    let str = dict[key] !== undefined ? dict[key] : (translations.en[key] !== undefined ? translations.en[key] : "");
    Object.keys(vars).forEach(k => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
    });
    return str;
}

function getProductName(product) {
    if (!product) return "";
    return currentLang === "ja" && product.nameJa ? product.nameJa : product.name;
}

function getProductSpecs(product) {
    if (!product) return "";
    return currentLang === "ja" && product.specsJa ? product.specsJa : product.specs;
}

function getLocalizedCountryName(country) {
    if (country === "Japan") return t("countryJapan");
    if (country === "Philippines") return t("countryPhilippines");
    return country;
}

function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    const btn = document.getElementById("lang-toggle-btn");
    if (btn) {
        btn.textContent = t("toggleLabel");
        btn.setAttribute(
            "aria-label",
            currentLang === "ja" ? "Switch to English" : "日本語に切り替え"
        );
    }

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
        searchInput.placeholder = t("searchPlaceholder");
    }

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        const value = t(key);
        if (value) {
            if (key === "announcement") {
                el.innerHTML = value;
            } else {
                el.textContent = value;
            }
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        const value = t(key);
        if (value) {
            el.placeholder = value;
        }
    });
}

function refreshActiveViewsAfterLangChange() {
    products = loadStoreProducts();
    const grid = document.getElementById("products-grid");
    if (grid) {
        filterCategory(activeCategoryFilter);
    }

    if (document.getElementById("product-detail-container")) {
        renderProductDetailPage();
    }

    const trackingResult = document.getElementById("tracking-result");
    const trackInput = document.getElementById("track-input");
    if (trackingResult && trackingResult.style.display !== "none" && trackInput && trackInput.value.trim()) {
        processTracking();
    }

    const cartModal = document.getElementById("cart-modal");
    if (cartModal && cartModal.style.display === "flex") {
        captureCheckoutFormState();
        renderCartModalContent();
    }

    const policyModal = document.getElementById("policy-modal");
    if (policyModal && policyModal.style.display === "flex" && activePolicyType) {
        const policies = getStorePolicies();
        const modalBody = document.getElementById("policy-modal-body");
        if (modalBody && policies[activePolicyType]) {
            modalBody.innerHTML = policies[activePolicyType];
        }
    }
}

function applyLanguage(lang) {
    currentLang = lang === "ja" ? "ja" : "en";
    localStorage.setItem("yg_lang", currentLang);
    applyStaticTranslations();
    refreshActiveViewsAfterLangChange();
}

function toggleLanguage() {
    applyLanguage(currentLang === "en" ? "ja" : "en");
}

let cart = JSON.parse(localStorage.getItem("yama_cart")) || [];
let currentCheckoutStep = 'cart'; // 'cart' or 'checkout'
let selectedPaymentMethod = 'paypal';
let billingAddressMode = 'same';
let activePolicyType = null;

const philippinesRegions = [
    "Abra", "Agusan del Norte", "Agusan del Sur", "Aklan", "Albay", "Antique",
    "Apayao", "Aurora", "Basilan", "Bataan", "Batanes", "Batangas", "Benguet",
    "Biliran", "Bohol", "Bukidnon", "Bulacan", "Cagayan", "Camarines Norte",
    "Camarines Sur", "Camiguin", "Capiz", "Catanduanes", "Cavite", "Cebu",
    "Cotabato", "Compostela Valley", "Davao del Norte", "Davao del Sur",
    "Davao Occidental", "Davao Oriental", "Dinagat Islands", "Eastern Samar",
    "Guimaras", "Ifugao", "Ilocos Norte", "Ilocos Sur", "Iloilo", "Isabela",
    "Kalinga", "La Union", "Laguna", "Lanao del Norte", "Lanao del Sur",
    "Leyte", "Maguindanao", "Marinduque", "Masbate", "Metro Manila",
    "Misamis Occidental", "Misamis Oriental", "Mountain", "Negros Occidental",
    "Negros Oriental", "Northern Samar", "Nueva Ecija", "Nueva Vizcaya",
    "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Pampanga",
    "Pangasinan", "Quezon", "Quirino", "Rizal", "Romblon", "Samar",
    "Sarangani", "Siquijor", "Sorsogon", "South Cotabato", "Southern Leyte",
    "Sultan Kudarat", "Sulu", "Surigao del Norte", "Surigao del Sur",
    "Tarlac", "Tawi-Tawi", "Zambales", "Zamboanga del Norte",
    "Zamboanga del Sur", "Zamboanga Sibugay"
];

const japanPrefectures = [
    "Hokkaido", "Aomori", "Iwate", "Miyagi", "Akita", "Yamagata", "Fukushima",
    "Ibaraki", "Tochigi", "Gunma", "Saitama", "Chiba", "Tokyo", "Kanagawa",
    "Niigata", "Toyama", "Ishikawa", "Fukui", "Yamanashi", "Nagano", "Gifu",
    "Shizuoka", "Aichi", "Mie", "Shiga", "Kyoto", "Osaka", "Hyogo", "Nara",
    "Wakayama", "Tottori", "Shimane", "Okayama", "Hiroshima", "Yamaguchi",
    "Tokushima", "Kagawa", "Ehime", "Kochi", "Fukuoka", "Saga", "Nagasaki",
    "Kumamoto", "Oita", "Miyazaki", "Kagoshima", "Okinawa"
];

let checkoutFormState = {
    email: "",
    newsletter: true,
    country: "Philippines",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    barangay: "",
    postal: "",
    city: "",
    region: "Cebu",
    prefecture: "",
    phone: ""
};

let billingFormState = {
    country: "Japan",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    barangay: "",
    postal: "",
    city: "",
    region: "Cebu",
    prefecture: "",
    phone: ""
};

function captureCheckoutFormState() {
    const emailEl = document.getElementById("chk-email");
    const newsEl = document.getElementById("chk-news");
    const countryEl = document.getElementById("chk-country");
    const fnameEl = document.getElementById("chk-fname");
    const lnameEl = document.getElementById("chk-lname");
    const addressEl = document.getElementById("chk-address");
    const aptEl = document.getElementById("chk-apt");
    const brgyEl = document.getElementById("chk-barangay");
    const postalEl = document.getElementById("chk-postal");
    const cityEl = document.getElementById("chk-city");
    const regionEl = document.getElementById("chk-region");
    const prefEl = document.getElementById("chk-prefecture");
    const phoneEl = document.getElementById("chk-phone");

    if (emailEl) checkoutFormState.email = emailEl.value;
    if (newsEl) checkoutFormState.newsletter = newsEl.checked;
    if (countryEl) checkoutFormState.country = countryEl.value;
    if (fnameEl) checkoutFormState.firstName = fnameEl.value;
    if (lnameEl) checkoutFormState.lastName = lnameEl.value;
    if (addressEl) checkoutFormState.address = addressEl.value;
    if (aptEl) checkoutFormState.apartment = aptEl.value;
    if (brgyEl) checkoutFormState.barangay = brgyEl.value;
    if (postalEl) checkoutFormState.postal = postalEl.value;
    if (cityEl) checkoutFormState.city = cityEl.value;
    if (regionEl) checkoutFormState.region = regionEl.value;
    if (prefEl) checkoutFormState.prefecture = prefEl.value;
    if (phoneEl) checkoutFormState.phone = phoneEl.value;

    const billCountryEl = document.getElementById("bill-country");
    const billLnameEl = document.getElementById("bill-lname");
    const billFnameEl = document.getElementById("bill-fname");
    const billPostalEl = document.getElementById("bill-postal");
    const billPrefEl = document.getElementById("bill-prefecture");
    const billRegionEl = document.getElementById("bill-region");
    const billCityEl = document.getElementById("bill-city");
    const billAddressEl = document.getElementById("bill-address");
    const billAptEl = document.getElementById("bill-apt");
    const billBrgyEl = document.getElementById("bill-barangay");
    const billPhoneEl = document.getElementById("bill-phone");

    if (billCountryEl) billingFormState.country = billCountryEl.value;
    if (billLnameEl) billingFormState.lastName = billLnameEl.value;
    if (billFnameEl) billingFormState.firstName = billFnameEl.value;
    if (billPostalEl) billingFormState.postal = billPostalEl.value;
    if (billPrefEl) billingFormState.prefecture = billPrefEl.value;
    if (billRegionEl) billingFormState.region = billRegionEl.value;
    if (billCityEl) billingFormState.city = billCityEl.value;
    if (billAddressEl) billingFormState.address = billAddressEl.value;
    if (billAptEl) billingFormState.apartment = billAptEl.value;
    if (billBrgyEl) billingFormState.barangay = billBrgyEl.value;
    if (billPhoneEl) billingFormState.phone = billPhoneEl.value;
}

function handleDeliveryCountryChange(newCountry) {
    captureCheckoutFormState();
    checkoutFormState.country = newCountry === "Japan" ? "Japan" : "Philippines";
    renderCartModalContent();
}

function handleBillingCountryChange(newCountry) {
    captureCheckoutFormState();
    billingFormState.country = newCountry === "Philippines" ? "Philippines" : "Japan";
    renderCartModalContent();
}

function buildLocalizedAddressFieldsHTML(prefix, state, isPhoneRequired) {
    const isJapan = state.country === "Japan";
    const phonePlaceholder = isPhoneRequired ? t("phonePlaceholder") : t("phoneOptionalPlaceholder");
    const phoneRequiredAttr = isPhoneRequired ? "required" : "";

    if (isJapan) {
        return `
            <div class="shopify-form-row shopify-form-group">
                <input type="text" class="shopify-input" id="${prefix}-lname" placeholder="${ygEscape(t("lastNamePlaceholder"))}" value="${ygEscape(state.lastName)}" required>
                <input type="text" class="shopify-input" id="${prefix}-fname" placeholder="${ygEscape(t("firstNamePlaceholder"))}" value="${ygEscape(state.firstName)}" required>
            </div>
            <div class="shopify-form-row shopify-form-group">
                <input type="text" class="shopify-input" id="${prefix}-postal" placeholder="${ygEscape(t("postalPlaceholder"))}" value="${ygEscape(state.postal)}" required>
                <select class="shopify-select" id="${prefix}-prefecture" required>
                    <option value="" disabled ${!state.prefecture ? "selected" : ""}>${ygEscape(t("prefecturePlaceholder"))}</option>
                    ${japanPrefectures.map(pref => `
                        <option value="${ygEscape(pref)}" ${pref === state.prefecture ? "selected" : ""}>
                            ${ygEscape(pref)}
                        </option>
                    `).join("")}
                </select>
            </div>
            <div class="shopify-form-group">
                <input type="text" class="shopify-input" id="${prefix}-city" placeholder="${ygEscape(t("cityPlaceholder"))}" value="${ygEscape(state.city)}" required>
            </div>
            <div class="shopify-form-group">
                <input type="text" class="shopify-input" id="${prefix}-address" placeholder="${ygEscape(t("addressPlaceholder"))}" value="${ygEscape(state.address)}" required>
            </div>
            <div class="shopify-form-group">
                <input type="text" class="shopify-input" id="${prefix}-apt" placeholder="${ygEscape(t("aptPlaceholder"))}" value="${ygEscape(state.apartment)}">
            </div>
            <div class="shopify-form-group" style="margin-bottom: ${isPhoneRequired ? "25px" : "0"};">
                <input type="tel" class="shopify-input" id="${prefix}-phone" placeholder="${ygEscape(phonePlaceholder)}" value="${ygEscape(state.phone)}" ${phoneRequiredAttr}>
            </div>
        `;
    }

    const activeRegion = philippinesRegions.includes(state.region) ? state.region : "Cebu";

    return `
        <div class="shopify-form-row shopify-form-group">
            <input type="text" class="shopify-input" id="${prefix}-fname" placeholder="${ygEscape(t("firstNamePlaceholder"))}" value="${ygEscape(state.firstName)}" required>
            <input type="text" class="shopify-input" id="${prefix}-lname" placeholder="${ygEscape(t("lastNamePlaceholder"))}" value="${ygEscape(state.lastName)}" required>
        </div>
        <div class="shopify-form-group">
            <input type="text" class="shopify-input" id="${prefix}-address" placeholder="${ygEscape(t("addressPlaceholder"))}" value="${ygEscape(state.address)}" required>
        </div>
        <div class="shopify-form-row shopify-form-group">
            <input type="text" class="shopify-input" id="${prefix}-apt" placeholder="${ygEscape(t("aptPlaceholder"))}" value="${ygEscape(state.apartment)}">
            <input type="text" class="shopify-input" id="${prefix}-barangay" placeholder="${ygEscape(t("barangayPlaceholder"))}" value="${ygEscape(state.barangay)}">
        </div>
        <div class="shopify-form-row shopify-form-group">
            <input type="text" class="shopify-input" id="${prefix}-postal" placeholder="${ygEscape(t("postalPlaceholder"))}" value="${ygEscape(state.postal)}" required>
            <input type="text" class="shopify-input" id="${prefix}-city" placeholder="${ygEscape(t("cityPlaceholder"))}" value="${ygEscape(state.city)}" required>
        </div>
        <div class="shopify-form-group">
            <select class="shopify-select" id="${prefix}-region">
                ${philippinesRegions.map(region => `
                    <option value="${ygEscape(region)}" ${region === activeRegion ? "selected" : ""}>
                        ${ygEscape(region)}
                    </option>
                `).join("")}
            </select>
        </div>
        <div class="shopify-form-group" style="margin-bottom: ${isPhoneRequired ? "25px" : "0"};">
            <input type="tel" class="shopify-input" id="${prefix}-phone" placeholder="${ygEscape(phonePlaceholder)}" value="${ygEscape(state.phone)}" ${phoneRequiredAttr}>
        </div>
    `;
}

function formatLocalizedAddressRecord(state) {
    const firstName = state.firstName.trim();
    const lastName = state.lastName.trim();
    const address = state.address.trim();
    const apartment = state.apartment.trim();
    const postal = state.postal.trim();
    const city = state.city.trim();
    const phone = state.phone.trim();

    if (state.country === "Japan") {
        const prefecture = state.prefecture.trim();
        const addressParts = [
            address,
            apartment,
            city,
            `${prefecture} ${postal}`.trim(),
            "Japan"
        ].filter(Boolean);

        return {
            country: "Japan",
            fullName: `${lastName} ${firstName}`.trim(),
            phone,
            address: addressParts.join(", ")
        };
    }

    const barangay = state.barangay.trim();
    const region = state.region || "Cebu";
    const addressParts = [
        address,
        apartment,
        barangay,
        `${city}, ${region} ${postal}`.trim(),
        "Philippines"
    ].filter(Boolean);

    return {
        country: "Philippines",
        fullName: `${firstName} ${lastName}`.trim(),
        phone,
        address: addressParts.join(", ")
    };
}

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    products = loadStoreProducts();
    applyStaticTranslations();
    updateCartBadge();

    const grid = document.getElementById("products-grid");
    if (grid) {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get("category");
        const searchParam = (urlParams.get("search") || "").trim();

        if (searchParam) {
            const searchInput = document.getElementById("search-input");
            if (searchInput) searchInput.value = searchParam;
            const q = searchParam.toLowerCase();
            renderProducts(products.filter(p =>
                String(p.name || "").toLowerCase().includes(q)
                || String(p.nameJa || "").toLowerCase().includes(q)
                || String(p.category || "").toLowerCase().includes(q)
                || String(p.specs || "").toLowerCase().includes(q)
                || String(p.specsJa || "").toLowerCase().includes(q)
            ));
        } else if (categoryParam) {
            filterCategory(categoryParam);
        } else {
            renderProducts(products);
        }
    }

    if (document.getElementById("product-detail-container")) {
        renderProductDetailPage();
    }
});

// Save cart to LocalStorage
function saveCart() {
    localStorage.setItem("yama_cart", JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) {
        badge.innerText = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    }
}

// Render Product Cards (Links to product-detail.html + hover Quick View + Sold Out indicator)
function renderProducts(items) {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = "";

    items.forEach(product => {
        const displayName = getProductName(product);
        const displaySpecs = getProductSpecs(product);
        const priorityLabel = product.type === "merch" ? t("badgeMerch") : t("badgeBikes");
        const detailUrl = `product-detail.html?id=${encodeURIComponent(product.id)}`;
        const isSoldOut = getAvailableStockForProduct(product) <= 0;
        const soldOutText = getSoldOutLabel();

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <span class="priority-tag">${ygEscape(priorityLabel)}</span>
            <div class="product-image">
                ${isSoldOut ? `<span class="sold-out-badge">${ygEscape(soldOutText.toUpperCase())}</span>` : ""}
                <a href="${detailUrl}" class="product-detail-link" aria-label="View ${ygEscape(displayName)}">
                    <img src="${product.image}" alt="${ygEscape(displayName)}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x200?text=No+Image+Available';">
                </a>
                <button type="button" class="card-quick-view-btn" onclick="event.stopPropagation(); openQuickView(${product.id})">
                    <i class="fa-regular fa-eye"></i> ${ygEscape(t("quickView"))}
                </button>
            </div>
            <div class="product-info">
                <h3 class="product-title">
                    <a href="${detailUrl}" class="product-title-link">${ygEscape(displayName)}</a>
                </h3>
                <p class="product-specs">${ygEscape(displaySpecs)}</p>
                <div class="product-price">
                    <span>${ygEscape(formatPrice(product.price))}</span>
                    ${isSoldOut ? `<span class="sold-out-text">${ygEscape(soldOutText)}</span>` : ""}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

let selectedQvSize = "";
let selectedDetailSize = "";

function formatProductSpecsHTML(specsText) {
    const raw = String(specsText || "").trim();
    if (!raw) return `<p class="pdp-spec-line">${ygEscape(t("noSpecs"))}</p>`;

    // Strip leading bullet characters if the user typed them manually
    const cleaned = raw
        .replace(/^\s*(?:[-*•▪▸►]+|\d+[.)])\s*/gm, "")
        .trim();

    // Split on newlines, semicolons, pipes, or multi-space runs first
    let chunks = cleaned
        .split(/\r?\n|[;|]+|\s{2,}/)
        .map(s => s.trim())
        .filter(Boolean);

    // Split on commas unless inside a decimal/dimension like "29x2.5"
    if (chunks.length <= 1) {
        const commaSplit = cleaned
            .split(/\s*,\s*(?![0-9])/)
            .map(s => s.trim())
            .filter(Boolean);
        if (commaSplit.length > 1) {
            chunks = commaSplit;
        }
    }

    // Split multiple "Label: Value" entries (e.g., "Fork: Fox ... Stem: Raceface ...")
    if (chunks.length <= 1) {
        const labelMatches = cleaned.match(/[^:\s][^:]{1,32}:\s*(?:(?![^:\s][^:]{1,32}:).)+/g);
        if (labelMatches && labelMatches.length > 1) {
            chunks = labelMatches.map(s => s.trim()).filter(Boolean);
        }
    }

    // Split slashes separating items (e.g., "Alloy / Boost 148 / Medium")
    if (chunks.length <= 1 && cleaned.includes(" / ")) {
        const slashSplit = cleaned
            .split(/\s+\/\s+/)
            .map(s => s.trim())
            .filter(Boolean);
        if (slashSplit.length > 1) {
            chunks = slashSplit;
        }
    }

    const bulletItems = (chunks.length > 0 ? chunks : [cleaned]).filter(Boolean);
    return `<ul class="pdp-spec-list">${bulletItems.map(line => `<li>${ygEscape(line)}</li>`).join("")}</ul>`;
}

function renderProductDetailPage() {
    products = loadStoreProducts();
    const container = document.getElementById("product-detail-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = parseInt(params.get("id"), 10);
    const product = products.find(p => p.id === idParam) || products[0];

    if (!product) {
        container.innerHTML = `<p>${ygEscape(t("productNotFound"))}</p>`;
        return;
    }

    selectedDetailSize = "";

    const displayName = getProductName(product);
    const displaySpecs = getProductSpecs(product);
    const images = (product.images && product.images.length > 0)
        ? product.images
        : [product.image];

    const skuCode = `YG-${String(product.category || "ITEM").toUpperCase()}-${String(product.id).padStart(3, "0")}`;
    const brandOrLabel = product.type === "merch" ? t("vendorMerch") : t("vendorBikes");
    const isSoldOut = getAvailableStockForProduct(product) <= 0;
    const disabledAttr = isSoldOut ? "disabled" : "";

    container.innerHTML = `
        <div class="pdp-layout">
            <div class="pdp-gallery">
                <div class="pdp-main-image">
                    <img src="${images[0]}" id="pdp-active-img" alt="${ygEscape(displayName)}" onerror="this.onerror=null; this.src='https://via.placeholder.com/600x450?text=No+Image+Available';">
                </div>
                ${images.length > 1 ? `
                    <div class="pdp-thumb-row">
                        ${images.map((img, idx) => `
                            <img src="${img}" class="pdp-thumb ${idx === 0 ? 'active' : ''}" onclick="switchPdpImage('${img}', this)" alt="${ygEscape(displayName)} thumbnail ${idx + 1}">
                        `).join("")}
                    </div>
                ` : ""}
            </div>

            <div class="pdp-info">
                <div class="pdp-vendor">${ygEscape(brandOrLabel)}</div>
                <h1 class="pdp-title">${ygEscape(displayName)}</h1>
                <div class="pdp-price">${ygEscape(formatPrice(product.price))}</div>
                <div class="pdp-tax-note">${ygEscape(t("taxIncluded"))}</div>

                ${product.sizes && product.sizes.length > 0 ? `
                    <div class="pdp-block">
                        <span class="pdp-label">${ygEscape(t("sizeLabel"))}</span>
                        <div class="pdp-size-options">
                            ${product.sizes.map(size => `
                                <button type="button" class="pdp-size-pill" onclick="selectDetailSize(this, '${ygEscape(size)}')" ${disabledAttr}>
                                    ${ygEscape(size)}
                                </button>
                            `).join("")}
                        </div>
                    </div>
                ` : ""}

                <div class="pdp-block">
                    <span class="pdp-label">${ygEscape(t("quantityLabel"))}</span>
                    <div class="pdp-qty-box">
                        <button type="button" onclick="adjustDetailQty(-1)" ${disabledAttr}>-</button>
                        <input type="text" id="pdp-qty-input" value="1" readonly>
                        <button type="button" onclick="adjustDetailQty(1)" ${disabledAttr}>+</button>
                    </div>
                </div>

                <div class="pdp-sku"><strong>${ygEscape(t("skuLabel"))}:</strong> ${ygEscape(skuCode)}</div>
                <p class="pdp-availability ${isSoldOut ? "sold-out-text" : ""}">
                    ${ygEscape(isSoldOut ? t("soldOutStatus") : t("availabilityNote"))}
                </p>

                <div class="pdp-actions">
                    <button type="button" class="pdp-btn-cart" onclick="addDetailToCart(${product.id}, false)" ${disabledAttr}>
                        ${ygEscape(isSoldOut ? getSoldOutLabel() : t("addToCart"))}
                    </button>
                    <button type="button" class="pdp-btn-paypal" onclick="addDetailToCart(${product.id}, true)" ${disabledAttr}>
                        ${ygEscape(t("payWith"))} <span style="font-weight:800; font-style:italic;">PayPal</span>
                    </button>
                </div>

                <div class="pdp-specs">
                    <strong>${ygEscape(t("specsHeading"))}</strong>
                    ${formatProductSpecsHTML(displaySpecs)}
                </div>
            </div>
        </div>
    `;
}

function switchPdpImage(imgSrc, thumbEl) {
    const mainImg = document.getElementById("pdp-active-img");
    if (mainImg) mainImg.src = imgSrc;
    document.querySelectorAll(".pdp-thumb").forEach(el => el.classList.remove("active"));
    if (thumbEl) thumbEl.classList.add("active");
}

function selectDetailSize(btnEl, size) {
    selectedDetailSize = size;
    document.querySelectorAll(".pdp-size-pill").forEach(el => el.classList.remove("selected"));
    if (btnEl) btnEl.classList.add("selected");
}

function adjustDetailQty(change) {
    const input = document.getElementById("pdp-qty-input");
    if (!input) return;
    const nextQty = Math.max(1, (parseInt(input.value, 10) || 1) + change);
    input.value = nextQty;
}

function addDetailToCart(productId, goToPayPalCheckout) {
    products = loadStoreProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (product.sizes && product.sizes.length > 0 && !selectedDetailSize) {
        showToast(t("selectSizeTitle"), t("selectSizeBodyPdp"));
        return;
    }

    const availableStock = getAvailableStockForProduct(product);
    if (availableStock <= 0) {
        showToast(getSoldOutLabel(), `${getProductName(product)} is ${getSoldOutLabel().toLowerCase()}.`);
        return;
    }

    const qtyInput = document.getElementById("pdp-qty-input");
    const requestedQty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;
    const chosenSize = selectedDetailSize || null;

    const existingIndex = cart.findIndex(item => item.id === productId && (item.selectedSize || null) === chosenSize);
    const currentInCart = existingIndex > -1 ? (cart[existingIndex].quantity || 1) : 0;
    const totalDesired = currentInCart + requestedQty;

    if (totalDesired > availableStock) {
        showToast(t("availabilityNote"), `${getProductName(product)} only has ${availableStock} in stock.`);
        return;
    }

    if (existingIndex > -1) {
        cart[existingIndex].quantity = totalDesired;
    } else {
        cart.push({
            ...product,
            quantity: requestedQty,
            selectedSize: chosenSize
        });
    }

    saveCart();

    if (goToPayPalCheckout) {
        selectedPaymentMethod = 'paypal';
        currentCheckoutStep = 'checkout';
        renderCartModalContent();
        openModal("cart-modal");
        return;
    }

    const sizeNote = chosenSize ? t("sizeSuffix", { size: chosenSize }) : "";
    showToast(
        t("addedToCartTitle"),
        t("addedToCartBody", { qty: requestedQty, name: getProductName(product), size: sizeNote })
    );
}

function openQuickView(productId) {
    products = loadStoreProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    selectedQvSize = "";

    const displayName = getProductName(product);
    const displaySpecs = getProductSpecs(product);
    const images = (product.images && product.images.length > 0)
        ? product.images.slice(0, 3)
        : [product.image, product.image, product.image];

    const isSoldOut = getAvailableStockForProduct(product) <= 0;
    const disabledAttr = isSoldOut ? "disabled" : "";

    const modalBody = document.getElementById('quick-view-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
        <div class="qv-grid">
            <!-- Left: 3 Vertical Thumbnails -->
            <div class="qv-thumb-column">
                ${images.map((img, idx) => `
                    <img src="${img}" class="qv-thumb ${idx === 0 ? 'active' : ''}" onclick="switchQvImage('${img}', this)">
                `).join('')}
            </div>

            <!-- Middle: Main Active Image Preview -->
            <div class="qv-main-img-container">
                <img src="${images[0]}" id="qv-active-img" alt="${ygEscape(displayName)}">
            </div>

            <!-- Right: Details, Quantity, Add to Cart, Specs & Warranty Badge -->
            <div class="qv-details-column">
                <h2 class="qv-title">${ygEscape(displayName)}</h2>
                <div class="qv-rating">⭐⭐⭐⭐⭐ <span>${ygEscape(t("reviewsCount"))}</span></div>

                ${product.sizes && product.sizes.length > 0 ? `
                    <div class="qv-size-wrapper">
                        <span class="qv-size-label">${ygEscape(t("selectSizeLabel"))}</span>
                        <div class="qv-size-options">
                            ${product.sizes.map(size => `
                                <button
                                    type="button"
                                    class="size-pill"
                                    onclick="selectApparelSize(this, '${ygEscape(size)}')"
                                    ${disabledAttr}>
                                    ${ygEscape(size)}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <div class="qv-qty-wrapper">
                    <span class="qv-qty-label">${ygEscape(t("quantityLabel"))}</span>
                    <div class="qv-qty-controls">
                        <button type="button" onclick="adjustQvQty(-1)" ${disabledAttr}>-</button>
                        <input type="text" id="qv-qty-input" value="1" readonly>
                        <button type="button" onclick="adjustQvQty(1)" ${disabledAttr}>+</button>
                    </div>
                </div>

                <div class="qv-price">
                    ${ygEscape(formatPrice(product.price))}
                </div>

                <div class="qv-stock-status ${isSoldOut ? "sold-out-text" : ""}" style="${isSoldOut ? "color: #c62828;" : ""}">
                    <i class="fa-solid ${isSoldOut ? "fa-circle-xmark" : "fa-truck"}"></i> ${ygEscape(isSoldOut ? getSoldOutLabel() : t("stockOnWay"))}
                </div>

                <button type="button" class="btn btn-primary qv-add-btn" onclick="addQvToCart(${product.id})" ${disabledAttr}>
                    ${ygEscape(isSoldOut ? getSoldOutLabel() : t("addToCartCap"))}
                </button>

                <div class="qv-specs-box">
                    <strong>${ygEscape(t("specsHeading"))}</strong>
                    ${formatProductSpecsHTML(displaySpecs)}
                </div>

                <!-- Warranty Badge & Policy Link -->
                <div class="qv-warranty-badge">
                    <i class="fa-solid fa-shield-halved"></i>
                    <strong>${ygEscape(t("warrantyLabel"))}</strong> ${ygEscape(t("warrantyText"))} |
                    <a href="#" onclick="openPolicyModal('warranty', event)">${ygEscape(t("learnMore"))}</a>
                </div>
            </div>
        </div>
    `;

    openModal('quick-view-modal');
}

function selectApparelSize(button, size) {
    selectedQvSize = size;
    document.querySelectorAll(".size-pill").forEach(pill => pill.classList.remove("selected"));
    button.classList.add("selected");
}

function switchQvImage(imgSrc, thumbElement) {
    document.getElementById('qv-active-img').src = imgSrc;
    document.querySelectorAll('.qv-thumb').forEach(t => {
        t.style.borderColor = '#ddd';
        t.classList.remove('active');
    });
    thumbElement.style.borderColor = '#000';
    thumbElement.classList.add('active');
}

function adjustQvQty(change) {
    const input = document.getElementById('qv-qty-input');
    if (!input) return;
    let qty = parseInt(input.value, 10) + change;
    if (qty < 1) qty = 1;
    input.value = qty;
}

function addQvToCart(productId) {
    products = loadStoreProducts();
    const product = products.find(p => p.id === productId);
    const qtyInput = document.getElementById("qv-qty-input");
    const quantity = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;

    if (!product) return;

    if (product.sizes && product.sizes.length > 0 && !selectedQvSize) {
        showToast(t("selectSizeTitle"), t("selectSizeBodyQv"));
        return;
    }

    const availableStock = getAvailableStockForProduct(product);
    if (availableStock <= 0) {
        showToast(getSoldOutLabel(), `${getProductName(product)} is ${getSoldOutLabel().toLowerCase()}.`);
        return;
    }

    const existingIndex = cart.findIndex(item => item.id === productId && item.selectedSize === (selectedQvSize || null));
    const currentInCart = existingIndex > -1 ? (cart[existingIndex].quantity || 1) : 0;
    const totalDesired = currentInCart + quantity;

    if (totalDesired > availableStock) {
        showToast(t("availabilityNote"), `${getProductName(product)} only has ${availableStock} in stock.`);
        return;
    }

    if (existingIndex > -1) {
        cart[existingIndex].quantity = totalDesired;
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            selectedSize: selectedQvSize || null
        });
    }

    saveCart();

    const sizeMessage = selectedQvSize ? t("sizeSuffix", { size: selectedQvSize }) : "";
    showToast(
        t("addedToCartTitle"),
        t("addedToCartBody", { qty: quantity, name: getProductName(product), size: sizeMessage })
    );
    closeModal("quick-view-modal");
}

// Filter Categories
function filterCategory(cat) {
    products = loadStoreProducts();
    activeCategoryFilter = cat || "all";

    const grid = document.getElementById("products-grid");
    if (!grid) {
        window.location.href = `products.html?category=${encodeURIComponent(activeCategoryFilter)}`;
        return;
    }

    const tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(tab => {
        tab.classList.remove("active");
        const handler = tab.getAttribute("onclick") || "";
        if (handler.includes(`'${activeCategoryFilter}'`)) {
            tab.classList.add("active");
        }
    });

    if (activeCategoryFilter === 'all') {
        renderProducts(products);
    } else if (activeCategoryFilter === 'merch') {
        renderProducts(products.filter(p => p.type === 'merch'));
    } else if (activeCategoryFilter === 'bikes') {
        renderProducts(products.filter(p => p.category === 'bikes'));
    } else {
        renderProducts(products.filter(p => p.category === activeCategoryFilter));
    }
}

// Modal Toggle Functions
function openModal(id) {
    const targetModal = document.getElementById(id);
    if (targetModal) {
        targetModal.style.display = "flex";
    }
}

function closeModal(id) {
    const targetModal = document.getElementById(id);
    if (targetModal) {
        targetModal.style.display = "none";
    }
    if (id === "policy-modal") {
        activePolicyType = null;
    }
}

// Order Tracking Lookup (Checks yama_orders_db first, then fallback transit estimate)
function processTracking() {
    const trackInput = document.getElementById("track-input");
    const resultBox = document.getElementById("tracking-result");

    if (!trackInput || !resultBox) return;

    const val = trackInput.value.trim();
    if (val === "") {
        showToast(t("missingInfoTitle"), t("enterValidRef"));
        return;
    }

    const normalizedRef = val.toUpperCase();
    let storedOrders = [];
    try {
        storedOrders = JSON.parse(localStorage.getItem("yama_orders_db")) || [];
    } catch (_) {
        storedOrders = [];
    }

    const matchedOrder = storedOrders.find(o => String(o.id || o.trackingId || "").toUpperCase() === normalizedRef);

    resultBox.style.display = "block";

    if (matchedOrder) {
        const orderStatus = matchedOrder.status || "Processing";
        const customerName = typeof matchedOrder.customer === "string"
            ? matchedOrder.customer
            : (matchedOrder.customer?.fullName || matchedOrder.customerName || "Customer");
        const orderTotalPhp = Number(matchedOrder.total ?? matchedOrder.grandTotal ?? 0);

        resultBox.innerHTML = `
            <strong>${ygEscape(t("orderStatusFor", { ref: normalizedRef }))}</strong><br>
            <p><i class="fa-solid fa-box"></i> ${ygEscape(t("statusLabel"))} <strong>${ygEscape(orderStatus)}</strong></p>
            <p>${ygEscape(t("customerDeliveryHeading"))}: <strong>${ygEscape(customerName)}</strong> &mdash; <strong>${ygEscape(formatPrice(orderTotalPhp, matchedOrder.currency || getActiveCurrency()))}</strong></p>
            <p><small>${ygEscape(t("reinforcedNote"))}</small></p>
        `;
        return;
    }

    resultBox.innerHTML = `
        <strong>${ygEscape(t("orderStatusFor", { ref: normalizedRef }))}</strong><br>
        <p><i class="fa-solid fa-ship"></i> ${ygEscape(t("statusLabel"))} <strong>${ygEscape(t("statusInTransit"))}</strong></p>
        <p>${ygEscape(t("estArrival"))}</p>
        <p><small>${ygEscape(t("reinforcedNote"))}</small></p>
    `;
}

function trackFromBanner() {
    const bannerInput = document.getElementById("banner-track-id");
    if (bannerInput && bannerInput.value.trim() !== "") {
        window.location.href = `track-order.html?id=${encodeURIComponent(bannerInput.value)}`;
    } else {
        window.location.href = "track-order.html";
    }
}

function addToCart(id) {
    products = loadStoreProducts();
    const item = products.find(p => p.id === id);
    if (!item) return;

    if (item.sizes && item.sizes.length > 0) {
        openQuickView(id);
        return;
    }

    const availableStock = getAvailableStockForProduct(item);
    if (availableStock <= 0) {
        showToast(getSoldOutLabel(), `${getProductName(item)} is ${getSoldOutLabel().toLowerCase()}.`);
        return;
    }

    const existingIndex = cart.findIndex(p => p.id === id && !p.selectedSize);
    const currentInCart = existingIndex > -1 ? (cart[existingIndex].quantity || 1) : 0;
    if (currentInCart + 1 > availableStock) {
        showToast(t("availabilityNote"), `${getProductName(item)} only has ${availableStock} in stock.`);
        return;
    }

    if (existingIndex > -1) {
        cart[existingIndex].quantity = currentInCart + 1;
    } else {
        cart.push({
            ...item,
            quantity: 1,
            selectedSize: null
        });
    }

    saveCart();
    showToast(t("addedToCartTitle"), t("singleAddedBody", { name: getProductName(item) }));
}

// Open Shopify Cart Modal
function openCart() {
    currentCheckoutStep = 'cart';
    renderCartModalContent();
    openModal("cart-modal");
}

function renderCartModalContent() {
    const modal = document.getElementById("cart-modal");
    if (!modal) return;

    let wrapper = modal.querySelector(".modal-content");
    if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "modal-content";
        modal.appendChild(wrapper);
    }

    let subtotalPhp = 0;
    cart.forEach(item => {
        subtotalPhp += (item.price * (item.quantity || 1));
    });

    if (currentCheckoutStep === 'cart') {
        if (cart.length === 0) {
            wrapper.innerHTML = `
                <span class="close-btn" onclick="closeModal('cart-modal')">&times;</span>
                <div class="cart-header-row">
                    <h2>${ygEscape(t("yourCart"))}</h2>
                    <span class="continue-shopping-link" onclick="closeModal('cart-modal')">${ygEscape(t("continueShopping"))}</span>
                </div>
                <div style="text-align: center; padding: 40px 0;">
                    <p style="color: #666; font-size: 15px; margin-bottom: 20px;">${ygEscape(t("cartEmpty"))}</p>
                    <button type="button" class="shopify-btn-black" onclick="closeModal('cart-modal')">${ygEscape(t("startShopping"))}</button>
                </div>
            `;
            return;
        }

        let tableRows = '';
        cart.forEach((item, index) => {
            const itemName = getProductName(item);
            const itemQty = item.quantity || 1;
            const itemTotalPhp = item.price * itemQty;
            const sizeText = item.selectedSize ? `<br><small>${ygEscape(t("sizeInline", { size: item.selectedSize }))}</small>` : '';

            tableRows += `
                <tr>
                    <td>
                        <div class="cart-product-cell">
                            <img src="${item.image}" class="cart-product-thumb" alt="${ygEscape(itemName)}">
                            <div class="cart-product-info">
                                <h4>${ygEscape(itemName)}</h4>
                                <p>${ygEscape(formatPrice(item.price))}</p>
                                ${sizeText}
                            </div>
                        </div>
                    </td>
                    <td class="col-qty" style="text-align: right;">
                        <div class="cart-qty-box">
                            <button type="button" onclick="updateCartItemQty(${index}, -1)">-</button>
                            <input type="text" value="${itemQty}" readonly>
                            <button type="button" onclick="updateCartItemQty(${index}, 1)">+</button>
                        </div>
                        <button type="button" class="cart-trash-btn" onclick="removeCartItem(${index})" title="${ygEscape(t("removeBtn"))}">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </td>
                    <td class="col-total cart-item-total">
                        ${ygEscape(formatPrice(itemTotalPhp))}
                    </td>
                </tr>
            `;
        });

        wrapper.innerHTML = `
            <span class="close-btn" onclick="closeModal('cart-modal')">&times;</span>
            <div class="cart-header-row">
                <h2>${ygEscape(t("yourCart"))}</h2>
                <span class="continue-shopping-link" onclick="closeModal('cart-modal')">${ygEscape(t("continueShopping"))}</span>
            </div>
            <table class="shopify-cart-table">
                <thead>
                    <tr>
                        <th>${ygEscape(t("colProduct"))}</th>
                        <th class="col-qty" style="text-align: right;">${ygEscape(t("colQuantity"))}</th>
                        <th class="col-total" style="text-align: right;">${ygEscape(t("colTotal"))}</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
            <div class="cart-footer-section">
                <div class="cart-estimated-total">
                    ${ygEscape(t("estimatedTotal"))} <span>${ygEscape(formatPriceWithCode(subtotalPhp))}</span>
                </div>
                <p class="cart-tax-note">${ygEscape(t("cartTaxNote"))}</p>
                <button type="button" class="shopify-btn-black" onclick="proceedToCheckout()">${ygEscape(t("checkoutBtn"))}</button>
            </div>
        `;
    } else {
        let summaryItemsHTML = '';
        cart.forEach(item => {
            const itemName = getProductName(item);
            const qty = item.quantity || 1;
            summaryItemsHTML += `
                <div class="summary-item-row">
                    <div class="summary-item-left">
                        <div style="position: relative;">
                            <img src="${item.image}" class="summary-thumb" alt="${ygEscape(itemName)}">
                            <span class="summary-badge-count">${qty}</span>
                        </div>
                        <div>
                            <strong style="font-size: 13px; display: block; color: #111;">${ygEscape(itemName)}</strong>
                            <small style="color: #666;">${item.selectedSize ? ygEscape(t("sizeInline", { size: item.selectedSize })) : ''}</small>
                        </div>
                    </div>
                    <span style="font-size: 13px; font-weight: 600;">${ygEscape(formatPrice(item.price * qty))}</span>
                </div>
            `;
        });

        const shippingFeePhp = SHIPPING_FEE_PHP;
        const estimatedTaxesPhp = subtotalPhp * TAX_RATE;
        const grandTotalPhp = subtotalPhp + shippingFeePhp + estimatedTaxesPhp;

        const deliveryFieldsHTML = buildLocalizedAddressFieldsHTML("chk", checkoutFormState, true);

        const differentBillingFormHTML = billingAddressMode === 'diff' ? `
            <div id="different-billing-fields" style="padding: 14px; border-top: 1px solid #e0e0e0; background: #fafafa;">
                <div class="shopify-form-group">
                    <label for="bill-country" style="display:block; font-size:11px; color:#666; margin-bottom:4px;">${ygEscape(t("countryRegionLabel"))}</label>
                    <select class="shopify-select" id="bill-country" onchange="handleBillingCountryChange(this.value)">
                        <option value="Japan" ${billingFormState.country === "Japan" ? "selected" : ""}>${ygEscape(t("countryJapan"))}</option>
                        <option value="Philippines" ${billingFormState.country === "Philippines" ? "selected" : ""}>${ygEscape(t("countryPhilippines"))}</option>
                    </select>
                </div>
                ${buildLocalizedAddressFieldsHTML("bill", billingFormState, false)}
            </div>
        ` : '';

        wrapper.innerHTML = `
            <span class="close-btn" onclick="closeModal('cart-modal')">&times;</span>
            <div class="cart-header-row" style="margin-bottom: 15px;">
                <span class="continue-shopping-link" onclick="currentCheckoutStep='cart'; renderCartModalContent();"><i class="fa-solid fa-arrow-left"></i> ${ygEscape(t("returnToCart"))}</span>
                <h2 style="font-size: 20px;">${ygEscape(t("secureCheckout"))}</h2>
            </div>

            <div class="shopify-checkout-container">
                <!-- Left Column: Forms -->
                <div>
                    <form id="shopify-checkout-form" onsubmit="completeShopifyOrder(event)">
                        <!-- Contact Section -->
                        <div class="checkout-section-title">${ygEscape(t("contactSection"))}</div>
                        <div class="shopify-form-group">
                            <input type="email" class="shopify-input" id="chk-email" placeholder="${ygEscape(t("emailPlaceholder"))}" value="${ygEscape(checkoutFormState.email)}" required>
                        </div>
                        <div style="margin-bottom: 20px; font-size: 12px; display: flex; align-items: center; gap: 6px;">
                            <input type="checkbox" id="chk-news" ${checkoutFormState.newsletter ? "checked" : ""}>
                            <label for="chk-news">${ygEscape(t("newsletterLabel"))}</label>
                        </div>

                        <!-- Delivery Section -->
                        <div class="checkout-section-title">${ygEscape(t("deliverySection"))}</div>
                        <div class="shopify-form-group">
                            <label for="chk-country" style="display:block; font-size:11px; color:#666; margin-bottom:4px;">${ygEscape(t("countryRegionLabel"))}</label>
                            <select class="shopify-select" id="chk-country" onchange="handleDeliveryCountryChange(this.value)">
                                <option value="Philippines" ${checkoutFormState.country === "Philippines" ? "selected" : ""}>${ygEscape(t("countryPhilippines"))}</option>
                                <option value="Japan" ${checkoutFormState.country === "Japan" ? "selected" : ""}>${ygEscape(t("countryJapan"))}</option>
                            </select>
                        </div>
                        ${deliveryFieldsHTML}

                        <!-- Payment Section -->
                        <div class="checkout-section-title">${ygEscape(t("paymentSection"))}</div>
                        <p style="font-size: 12px; color: #666; margin-bottom: 10px;">${ygEscape(t("paymentEncryptedNote"))}</p>

                        <div class="shopify-payment-box">
                            <!-- Option 1: PayPal -->
                            <div class="shopify-payment-option ${selectedPaymentMethod === 'paypal' ? 'active-payment' : ''}" onclick="selectPayment('paypal')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="pay" ${selectedPaymentMethod === 'paypal' ? 'checked' : ''}> ${ygEscape(t("payPayPal"))}</label>
                                    <i class="fa-brands fa-paypal" style="color: #003087; font-size: 18px;"></i>
                                </div>
                                <div class="payment-subpanel">
                                    <p>${ygEscape(t("payPayPalDesc"))}</p>
                                </div>
                            </div>

                            <!-- Option 2: PayMongo -->
                            <div class="shopify-payment-option ${selectedPaymentMethod === 'paymongo' ? 'active-payment' : ''}" onclick="selectPayment('paymongo')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="pay" ${selectedPaymentMethod === 'paymongo' ? 'checked' : ''}> ${ygEscape(t("payPayMongo"))}</label>
                                    <div style="display: flex; gap: 4px; font-size: 11px; font-weight: bold;">
                                        <span style="background: #eb001b; color:white; padding:2px 6px; border-radius:3px;">MC</span>
                                        <span style="background: #1a1f71; color:white; padding:2px 6px; border-radius:3px;">VISA</span>
                                        <span style="background: #0056b3; color:white; padding:2px 6px; border-radius:3px;">GCash</span>
                                    </div>
                                </div>
                                <div class="payment-subpanel">
                                    <p>${ygEscape(t("payPayMongoDesc"))}</p>
                                </div>
                            </div>

                            <!-- Option 3: COD -->
                            <div class="shopify-payment-option ${selectedPaymentMethod === 'cod' ? 'active-payment' : ''}" onclick="selectPayment('cod')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="pay" ${selectedPaymentMethod === 'cod' ? 'checked' : ''}> ${ygEscape(t("payCod"))}</label>
                                </div>
                                <div class="payment-subpanel">
                                    <p>${ygEscape(t("payCodDesc"))}</p>
                                </div>
                            </div>

                            <!-- Option 4: Bank Deposit -->
                            <div class="shopify-payment-option ${selectedPaymentMethod === 'bank' ? 'active-payment' : ''}" onclick="selectPayment('bank')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="pay" ${selectedPaymentMethod === 'bank' ? 'checked' : ''}> ${ygEscape(t("payBank"))}</label>
                                </div>
                                <div class="payment-subpanel">
                                    <p>${ygEscape(t("payBankDesc"))}</p>
                                </div>
                            </div>

                            <!-- Option 5: Cash Payment at Store -->
                            <div class="shopify-payment-option ${selectedPaymentMethod === 'store' ? 'active-payment' : ''}" onclick="selectPayment('store')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="pay" ${selectedPaymentMethod === 'store' ? 'checked' : ''}> ${ygEscape(t("payStore"))}</label>
                                </div>
                                <div class="payment-subpanel">
                                    <p>${ygEscape(t("payStoreDesc"))}</p>
                                </div>
                            </div>

                            <!-- Option 6: GCash -->
                            <div class="shopify-payment-option ${selectedPaymentMethod === 'gcash' ? 'active-payment' : ''}" onclick="selectPayment('gcash')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="pay" ${selectedPaymentMethod === 'gcash' ? 'checked' : ''}> ${ygEscape(t("payGcash"))}</label>
                                </div>
                                <div class="payment-subpanel">
                                    <p>${t("payGcashDesc")}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Billing Address Section -->
                        <div class="checkout-section-title" style="margin-top: 25px;">${ygEscape(t("billingSection"))}</div>
                        <div class="shopify-payment-box">
                            <div class="shopify-payment-option ${billingAddressMode === 'same' ? 'active-payment' : ''}" onclick="selectBilling('same')">
                                <div class="shopify-payment-header">
                                    <label><input type="radio" name="bill" ${billingAddressMode === 'same' ? 'checked' : ''}> ${ygEscape(t("billingSame"))}</label>
                                </div>
                            </div>
                            <div class="shopify-payment-option ${billingAddressMode === 'diff' ? 'active-payment' : ''}">
                                <div class="shopify-payment-header" onclick="selectBilling('diff')">
                                    <label><input type="radio" name="bill" ${billingAddressMode === 'diff' ? 'checked' : ''}> ${ygEscape(t("billingDiff"))}</label>
                                </div>
                                ${differentBillingFormHTML}
                            </div>
                        </div>

                        <button type="submit" class="shopify-blue-btn">${ygEscape(t("completeOrderBtn"))}</button>
                    </form>
                </div>

                <!-- Right Column: Order Summary Sidebar -->
                <div class="checkout-summary-sidebar">
                    <div style="max-height: 250px; overflow-y: auto; margin-bottom: 15px; border-bottom: 1px solid #ddd; padding-bottom: 10px;">
                        ${summaryItemsHTML}
                    </div>
                    <div class="summary-item-row">
                        <span style="color: #555;">${ygEscape(t("subtotalLabel"))}</span>
                        <strong>${ygEscape(formatPrice(subtotalPhp))}</strong>
                    </div>
                    <div class="summary-item-row">
                        <span style="color: #555;">${ygEscape(t("shippingLabel"))}</span>
                        <span>${ygEscape(formatPrice(shippingFeePhp))}</span>
                    </div>
                    <div class="summary-item-row">
                        <span style="color: #555;">${ygEscape(t("estimatedTaxesLabel"))}</span>
                        <span>${ygEscape(formatPrice(estimatedTaxesPhp))}</span>
                    </div>
                    <hr style="border: none; border-top: 1px solid #ddd; margin: 15px 0;">
                    <div class="summary-item-row" style="font-size: 16px; font-weight: bold;">
                        <span>${ygEscape(t("totalLabel"))}</span>
                        <span>${ygEscape(formatPriceWithCode(grandTotalPhp))}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

function proceedToCheckout() {
    if (cart.length === 0) return;

    const overStockItem = cart.find(item => (item.quantity || 1) > getAvailableStockForProduct(item));
    if (overStockItem) {
        const available = getAvailableStockForProduct(overStockItem);
        showToast(t("availabilityNote"), `${getProductName(overStockItem)} only has ${available} in stock.`);
        return;
    }

    currentCheckoutStep = 'checkout';
    renderCartModalContent();
}

function selectPayment(method) {
    captureCheckoutFormState();
    selectedPaymentMethod = method;
    renderCartModalContent();
}

function selectBilling(mode) {
    captureCheckoutFormState();
    billingAddressMode = mode;
    renderCartModalContent();
}

function updateCartItemQty(index, change) {
    if (!cart[index]) return;
    if (!cart[index].quantity) cart[index].quantity = 1;

    const maxStock = getAvailableStockForProduct(cart[index]);
    const nextQty = cart[index].quantity + change;

    if (nextQty < 1) {
        cart[index].quantity = 1;
    } else if (change > 0 && nextQty > maxStock) {
        cart[index].quantity = Math.max(1, maxStock);
        showToast(t("availabilityNote"), `${getProductName(cart[index])}: max ${maxStock} available.`);
    } else {
        cart[index].quantity = nextQty;
    }

    saveCart();
    renderCartModalContent();
}

function removeCartItem(index) {
    const removed = cart.splice(index, 1)[0];
    saveCart();
    renderCartModalContent();
    if (removed) {
        showToast(t("itemRemovedTitle"), t("itemRemovedBody", { name: getProductName(removed) }));
    }
}

function completeShopifyOrder(e) {
    e.preventDefault();
    captureCheckoutFormState();

    const overStockItem = cart.find(item => (item.quantity || 1) > getAvailableStockForProduct(item));
    if (overStockItem) {
        const available = getAvailableStockForProduct(overStockItem);
        showToast(t("availabilityNote"), `${getProductName(overStockItem)} only has ${available} in stock.`);
        return;
    }

    const email = checkoutFormState.email.trim();
    const deliveryRecord = formatLocalizedAddressRecord(checkoutFormState);

    const billingRecord = billingAddressMode === 'diff'
        ? formatLocalizedAddressRecord(billingFormState)
        : deliveryRecord;

    let subtotalPhp = 0;
    cart.forEach(item => {
        subtotalPhp += (item.price * (item.quantity || 1));
    });

    const shippingFeePhp = SHIPPING_FEE_PHP;
    const estimatedTaxesPhp = subtotalPhp * TAX_RATE;
    const grandTotalPhp = subtotalPhp + shippingFeePhp + estimatedTaxesPhp;
    const currency = getActiveCurrency();
    const trackingId = "YG-" + Math.floor(1000 + Math.random() * 9000);
    const customerDisplayName = deliveryRecord.fullName || email || "Customer";

    const normalizedItems = cart.map(item => {
        const qty = item.quantity || 1;
        return {
            id: item.id,
            name: item.name,
            nameJa: item.nameJa || item.name,
            price: item.price,
            quantity: qty,
            qty,
            selectedSize: item.selectedSize || null,
            image: item.image
        };
    });

    const order = {
        id: trackingId,
        trackingId,
        customerName: customerDisplayName,
        payment: selectedPaymentMethod.toUpperCase(),
        total: grandTotalPhp,
        status: "Processing",
        date: new Date().toLocaleDateString(currentLang === "ja" ? "ja-JP" : "en-PH", {
            year: "numeric",
            month: "short",
            day: "numeric"
        }) + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        currency,
        exchangeRate: currency === "JPY" ? PHP_TO_JPY_RATE : 1,
        customer: {
            country: deliveryRecord.country,
            fullName: customerDisplayName,
            email,
            phone: deliveryRecord.phone,
            address: deliveryRecord.address
        },
        billing: {
            mode: billingAddressMode,
            country: billingRecord.country,
            fullName: billingRecord.fullName,
            phone: billingRecord.phone,
            address: billingRecord.address
        },
        paymentMethod: selectedPaymentMethod,
        items: normalizedItems,
        subtotal: subtotalPhp,
        shippingFee: shippingFeePhp,
        estimatedTaxes: estimatedTaxesPhp,
        grandTotal: grandTotalPhp
    };

    const existingOrders = JSON.parse(localStorage.getItem("yama_orders_db")) || [];
    existingOrders.unshift(order);
    localStorage.setItem("yama_orders_db", JSON.stringify(existingOrders));

    deductOrderedStock(normalizedItems);

    if (document.getElementById("products-grid")) {
        filterCategory(activeCategoryFilter);
    }
    if (document.getElementById("product-detail-container")) {
        renderProductDetailPage();
    }

    cart = [];
    saveCart();
    currentCheckoutStep = "cart";

    showToast(
        t("orderPlacedTitle"),
        t("orderPlacedBody", { id: order.trackingId, method: selectedPaymentMethod.toUpperCase() })
    );
    renderOrderReceipt(order);
    openModal("cart-modal");
}

function renderOrderReceipt(order) {
    const modal = document.getElementById("cart-modal");
    if (!modal) return;

    let wrapper = modal.querySelector(".modal-content");
    if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "modal-content";
        modal.appendChild(wrapper);
    }

    const receiptCurrency = order.currency || getActiveCurrency();
    const fmt = amt => formatPrice(amt, receiptCurrency);
    const fmtWithCode = amt => formatPriceWithCode(amt, receiptCurrency);

    const paymentLabels = {
        paypal: t("payPayPal"),
        paymongo: t("payPayMongo"),
        cod: t("payCod"),
        bank: t("payBank"),
        store: t("payStore"),
        gcash: t("payGcash")
    };

    const billingSummaryHTML = order.billing && order.billing.mode === "diff"
        ? `
            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #ddd;">
                <strong style="display:block; margin-bottom:2px; color:#111;">${ygEscape(t("billingAddressHeading", { country: getLocalizedCountryName(order.billing.country || "") }))}</strong>
                <div>${ygEscape(order.billing.fullName)}</div>
                ${order.billing.phone ? `<div>${ygEscape(order.billing.phone)}</div>` : ""}
                <div style="color:#555;">${ygEscape(order.billing.address)}</div>
            </div>
        `
        : `<div style="color:#555; margin-top:6px;"><strong>${ygEscape(t("billingSameSummary"))}</strong></div>`;

    const itemsRows = order.items.map(item => {
        const itemName = getProductName(item);
        const qty = item.quantity || item.qty || 1;
        const lineTotal = item.price * qty;
        const sizeBadge = item.selectedSize ? ` <small>${ygEscape(t("sizeSuffix", { size: item.selectedSize }))}</small>` : "";
        return `
            <div style="display:flex; justify-content:space-between; gap:12px; padding:8px 0; border-bottom:1px solid #eee; font-size:13px;">
                <div>
                    <strong>${ygEscape(itemName)}</strong>${sizeBadge}
                    <div style="color:#666;">${ygEscape(t("qtyShort"))} ${qty} &times; ${ygEscape(fmt(item.price))}</div>
                </div>
                <div style="font-weight:600; white-space:nowrap;">
                    ${ygEscape(fmt(lineTotal))}
                </div>
            </div>
        `;
    }).join("");

    wrapper.innerHTML = `
        <span class="close-btn" onclick="closeModal('cart-modal')">&times;</span>
        <div id="yg-receipt-printable" style="padding: 6px 2px;">
            <div style="border-bottom: 2px solid #111; padding-bottom: 12px; margin-bottom: 16px; display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
                <div>
                    <h2 style="margin:0; font-size:20px; letter-spacing:0.5px;">YAMA GEARS</h2>
                    <p style="margin:2px 0 0; font-size:12px; color:#666;">${ygEscape(t("receiptTitle"))}</p>
                </div>
                <div style="text-align:right; font-size:12px;">
                    <div><strong>${ygEscape(t("refIdLabel"))}</strong> ${ygEscape(order.trackingId)}</div>
                    <div style="color:#666;">${ygEscape(order.date)}</div>
                </div>
            </div>

            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:12px; background:#fafafa; border:1px solid #e5e5e5; border-radius:6px; padding:12px; margin-bottom:16px; font-size:12px;">
                <div>
                    <strong style="display:block; margin-bottom:4px; color:#111;">${ygEscape(t("customerDeliveryHeading"))}</strong>
                    <div>${ygEscape(order.customer.fullName)}</div>
                    <div>${ygEscape(order.customer.email)}</div>
                    <div>${ygEscape(order.customer.phone)}</div>
                    <div style="color:#555; margin-top:4px;">${ygEscape(order.customer.address)}</div>
                    ${billingSummaryHTML}
                </div>
                <div>
                    <strong style="display:block; margin-bottom:4px; color:#111;">${ygEscape(t("paymentTrackingHeading"))}</strong>
                    <div><strong>${ygEscape(t("methodLabel"))}</strong> ${ygEscape(paymentLabels[order.paymentMethod] || order.paymentMethod.toUpperCase())}</div>
                    <div><strong>${ygEscape(t("statusLabel"))}</strong> ${ygEscape(t("statusConfirmed"))}</div>
                    <div style="color:#555; margin-top:4px;">${t("useRefTrackNote", { id: ygEscape(order.trackingId) })}</div>
                </div>
            </div>

            <div style="margin-bottom:14px;">
                <strong style="font-size:13px; display:block; margin-bottom:6px;">${ygEscape(t("itemsOrderedHeading"))}</strong>
                ${itemsRows}
            </div>

            <div style="font-size:13px; margin-top:12px;">
                <div style="display:flex; justify-content:space-between; padding:4px 0; color:#555;">
                    <span>${ygEscape(t("subtotalLabel"))}</span>
                    <span>${ygEscape(fmt(order.subtotal))}</span>
                </div>
                <div style="display:flex; justify-content:space-between; padding:4px 0; color:#555;">
                    <span>${ygEscape(t("shippingLabel"))}</span>
                    <span>${ygEscape(fmt(order.shippingFee))}</span>
                </div>
                <div style="display:flex; justify-content:space-between; padding:4px 0; color:#555;">
                    <span>${ygEscape(t("estimatedTaxesCap"))}</span>
                    <span>${ygEscape(fmt(order.estimatedTaxes))}</span>
                </div>
                <div style="display:flex; justify-content:space-between; padding:10px 0 4px; margin-top:6px; border-top:1px solid #ddd; font-size:16px; font-weight:700;">
                    <span>${ygEscape(t("totalPaidLabel"))}</span>
                    <span>${ygEscape(fmtWithCode(order.grandTotal))}</span>
                </div>
            </div>
        </div>

        <div style="display:flex; gap:10px; margin-top:18px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" onclick="printOrderReceipt()">
                <i class="fa-solid fa-print"></i> ${ygEscape(t("printReceiptBtn"))}
            </button>
            <button type="button" class="shopify-btn-black" style="flex:1;" onclick="closeModal('cart-modal')">
                ${ygEscape(t("continueShopping"))}
            </button>
        </div>
    `;
}

function printOrderReceipt() {
    const receiptEl = document.getElementById("yg-receipt-printable");
    if (!receiptEl) return;

    const printWindow = window.open("", "_blank", "width=700,height=800");
    if (!printWindow) {
        window.print();
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Yama Gears Receipt</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 24px; color: #111; }
            </style>
        </head>
        <body>
            ${receiptEl.innerHTML}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
}

// Custom Toast Notification Helper Function
function showToast(title, message) {
    let toast = document.getElementById("toast-notification");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-notification";
        toast.className = "toast-notification";
        toast.innerHTML = `
            <i class="fa-solid fa-circle-check toast-icon"></i>
            <div class="toast-message">
                <h4 id="toast-title"></h4>
                <p id="toast-desc"></p>
            </div>
        `;
        document.body.appendChild(toast);
    }

    document.getElementById("toast-title").innerText = title;
    document.getElementById("toast-desc").innerText = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 4000);
}

// Updated Inquiry Submission saving to localStorage for Admin Inquiries panel
function submitInquiry(e) {
    e.preventDefault();

    const nameInput = document.getElementById("inquiry-name");
    const emailInput = document.getElementById("inquiry-email");
    const messageInput = document.getElementById("inquiry-message");

    const name = nameInput ? nameInput.value.trim() : "Valued Customer";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!email || !message) {
        showToast(t("missingInfoTitle"), t("missingInfoBody"));
        return;
    }

    const inquiries = JSON.parse(localStorage.getItem("yama_inquiries_db")) || [];

    const newInquiry = {
        id: Date.now(),
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "Pending",
        adminReply: ""
    };

    inquiries.push(newInquiry);
    localStorage.setItem("yama_inquiries_db", JSON.stringify(inquiries));

    showToast(t("inquirySentTitle"), t("inquirySentBody"));
    e.target.reset();
}

function toggleInlineSearch() {
    const wrapper = document.getElementById('nav-search-wrapper');
    const input = document.getElementById('search-input');

    if (!wrapper.classList.contains('active')) {
        wrapper.classList.add('active');
        input.focus();
    } else {
        if (input.value.trim() !== "") {
            executeSearch();
        } else {
            wrapper.classList.remove('active');
        }
    }
}

function handleSearchKey(event) {
    if (event.key === 'Enter') {
        executeSearch();
    }
}

function executeSearch() {
    const query = document.getElementById('search-input').value.trim();
    if (query !== '') {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

document.addEventListener('click', function(e) {
    const wrapper = document.getElementById('nav-search-wrapper');
    if (wrapper && !wrapper.contains(e.target) && wrapper.classList.contains('active')) {
        if (document.getElementById('search-input').value.trim() === "") {
            wrapper.classList.remove('active');
        }
    }
});

function ygEscape(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function getStorePolicies() {
    return {
        terms: `
            <h2>${ygEscape(t("policyTermsTitle"))}</h2>
            <p>${ygEscape(t("policyTermsIntro"))}</p>
            <ul>
                <li>${t("policyTerms1")}</li>
                <li>${t("policyTerms2")}</li>
                <li>${t("policyTerms3")}</li>
            </ul>
        `,
        warranty: `
            <h2>${ygEscape(t("policyWarrantyTitle"))}</h2>
            <p>${ygEscape(t("policyWarrantyIntro"))}</p>
            <ul>
                <li>${t("policyWarranty1")}</li>
                <li>${t("policyWarranty2")}</li>
                <li>${t("policyWarranty3")}</li>
            </ul>
        `,
        cancellation: `
            <h2>${ygEscape(t("policyCancelTitle"))}</h2>
            <p>${ygEscape(t("policyCancelIntro"))}</p>
            <ul>
                <li>${t("policyCancel1")}</li>
                <li>${t("policyCancel2")}</li>
                <li>${t("policyCancel3")}</li>
            </ul>
        `
    };
}

function openPolicyModal(policyType, event) {
    if (event) event.preventDefault();
    closeModal("quick-view-modal");

    activePolicyType = policyType;
    const policies = getStorePolicies();
    const modalBody = document.getElementById("policy-modal-body");
    if (modalBody && policies[policyType]) {
        modalBody.innerHTML = policies[policyType];
        openModal("policy-modal");
    }
}