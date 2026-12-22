const API_URL = 'https://script.google.com/macros/s/AKfycbzYORVsjwSYkABKFvKkoz7FC2wczyWv093tK1v6ZIr_HzmYXs9G0nNaXeNVpE0auF8IBw/exec';
const GOOGLE_SHEET_ID = '1K8GGCXFO4q7U-JQN2XzOhFmpwTtICEMROidVqqbmhnU'; // ضع هنا Sheet ID أو سيتم حقنه تلقائياً عند النشر من تطبيق الأدمن
const CONTENT_API_URL = `${API_URL}?type=content`;
const FALLBACK_IMAGE = 'images/logo.png';

const defaultConfig = {
    whatsappNumber: '+963993577995',
    ctaWhatsappMsg: 'مرحباً، أريد استشارة عطرية لاختيار عطر مناسب',
    featuredOfferWhatsappMsg: 'مرحباً، أريد طلب باقة السحر الشرقي والفرنسي'
};

const fallbackProducts = [
    {
        id: 1,
        name: 'Midnight Rose',
        description: 'خلطة ساحرة تجمع بين الوردة الدافئة والعود والفانيلا الفاخرة.',
        price: 550000,
        oldPrice: 700000,
        discountLabel: 'خصم 21%',
        isOffer: true,
        image: 'armazi.jpg'
    },
    {
        id: 2,
        name: 'Ocean Breeze',
        description: 'رائحة بحرية منعشة مع لمسات من البرغموت والليمون وملح البحر.',
        price: 480000,
        image: 'chanel_eau-de-perfum.jpg'
    },
    {
        id: 3,
        name: 'Golden Amber',
        description: 'درجات دافئة من العنبر الذهبي وخشب الصندل والفانيلا الحلوة.',
        price: 620000,
        oldPrice: 780000,
        discountLabel: 'عرض خاص',
        isOffer: true,
        image: '40Notes.jpg'
    },
    {
        id: 4,
        name: 'Velvet Oud',
        description: 'عود غني مع الزعفران الفاخر والجلد في تركيبة ملكية ثابتة.',
        price: 850000,
        image: 'CitrusBloom.jpg'
    },
    {
        id: 5,
        name: 'Citrus Bloom',
        description: 'برتقال منعش مع الياسمين الأبيض والمسك لإشعاع نهاري لطيف.',
        price: 420000,
        oldPrice: 520000,
        discountLabel: 'وفر 19%',
        isOffer: true,
        image: 'dolce&gabbna.jpg'
    },
    {
        id: 6,
        name: 'Midnight Jasmine',
        description: 'ياسمين استوائي مع الجاردينيا والمسك الأبيض لنعومة تدوم طويلاً.',
        price: 920000,
        image: 'pink-space.jpg'
    }
];

let siteContent = { ...defaultConfig };
let allProducts = [];
let activeFilter = 'all';
let searchQuery = '';
let favorites = JSON.parse(localStorage.getItem('rg_favorites') || '[]').map(String);

const themeToggle = document.getElementById('themeToggle');
const favFilterBtn = document.getElementById('favFilterBtn');
const favCountEl = document.getElementById('favCount');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const searchInput = document.getElementById('searchInput');
const filterPills = document.querySelectorAll('.pill');
const topbar = document.getElementById('topbar');
const modal = document.getElementById('quickViewModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const toastEl = document.getElementById('toast');

/* الثيم */
function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-theme', isDark);
    const icon = themeToggle.querySelector('i');
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

applyTheme(localStorage.getItem('theme') || 'dark');

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-theme');
    applyTheme(isDark ? 'light' : 'dark');
});

/* قائمة الموبايل وظل الهيدر */
mobileMenuBtn.addEventListener('click', () => {
    mobileDrawer.classList.toggle('open');
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
});

window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 24);
});

/* إشعار Toast */
let toastTimer;
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* تحويل لون HEX إلى RGBA */
function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const full = clean.length === 3
        ? clean.split('').map((c) => c + c).join('')
        : clean;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    if ([r, g, b].some(Number.isNaN)) return '';
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* تطبيق ألوان الثيم الديناميكية بدون كسر الوضع الفاتح */
function applyDynamicThemeColors(content) {
    const validHex = (val) => typeof val === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(val.trim());

    const darkSurfaceRules = [];
    const accentRules = [];

    const darkSurfaceMap = {
        themeBg: '--bg',
        themeBgElevated: '--bg-elevated',
        themeBgSoft: '--bg-soft',
        themeText: '--text',
        themeMuted: '--muted'
    };

    const accentMap = {
        themeGold: '--gold',
        themeGoldLight: '--gold-light',
        themeGoldDark: '--gold-dark'
    };

    Object.entries(darkSurfaceMap).forEach(([key, cssVar]) => {
        if (validHex(content[key])) {
            const hex = content[key].trim();
            darkSurfaceRules.push(`${cssVar}: ${hex};`);
            if (key === 'themeBg') {
                const glass = hexToRgba(hex, 0.84);
                if (glass) darkSurfaceRules.push(`--glass: ${glass};`);
            }
        }
    });

    Object.entries(accentMap).forEach(([key, cssVar]) => {
        if (validHex(content[key])) {
            const hex = content[key].trim();
            accentRules.push(`${cssVar}: ${hex};`);
            if (key === 'themeGold') {
                const borderGold = hexToRgba(hex, 0.34);
                if (borderGold) accentRules.push(`--border-gold: ${borderGold};`);
            }
        }
    });

    let styleTag = document.getElementById('dynamic-theme-vars');
    if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'dynamic-theme-vars';
        document.head.appendChild(styleTag);
    }

    const cssParts = [];
    if (accentRules.length) {
        cssParts.push(`:root { ${accentRules.join(' ')} }`);
    }
    if (darkSurfaceRules.length || accentRules.length) {
        cssParts.push(`body.dark-theme { ${[...darkSurfaceRules, ...accentRules].join(' ')} }`);
    }
    styleTag.textContent = cssParts.join('\n');
}

/* تحويل بيانات المحتوى من Google Sheets إلى كائن موحد */
function normalizeContentData(raw) {
    if (!raw) return {};
    if (Array.isArray(raw)) {
        const mapped = {};
        raw.forEach((row) => {
            if (!row || typeof row !== 'object') return;
            const key = row.key || row.Key || row.name || row.id;
            const value = row.value ?? row.Value ?? row.text ?? row.content;
            if (key && value !== undefined && value !== '') {
                mapped[String(key).trim()] = String(value);
            }
        });
        return mapped;
    }
    if (typeof raw === 'object') {
        return raw;
    }
    return {};
}

function resolveImageUrl(imageValue) {
    const raw = String(imageValue || '').trim();
    if (!raw) return FALLBACK_IMAGE;
    if (/^https?:\/\//i.test(raw) || raw.startsWith('data:')) {
        return raw;
    }
    if (raw.startsWith('images/')) {
        return encodeURI(raw);
    }
    return `images/${encodeURI(raw)}`;
}

/* تحديث روابط واتساب فقط */
function updateWhatsappLinks() {
    const rawWa = (siteContent.whatsappNumber || defaultConfig.whatsappNumber).trim();
    const waNumber = rawWa.replace(/[^\d+]/g, '');
    if (!siteContent.whatsappDisplay && siteContent.whatsappNumber) {
        document.querySelectorAll('[data-cms="whatsappDisplay"]').forEach((el) => {
            el.textContent = rawWa;
        });
    }
    const featuredBtn = document.getElementById('featuredOfferBtn');
    const ctaBtn = document.getElementById('ctaWhatsappBtn');
    const footerWa = document.getElementById('footerWhatsappLink');

    if (featuredBtn) {
        featuredBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(siteContent.featuredOfferWhatsappMsg || defaultConfig.featuredOfferWhatsappMsg)}`;
    }
    if (ctaBtn) {
        ctaBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(siteContent.ctaWhatsappMsg || defaultConfig.ctaWhatsappMsg)}`;
    }
    if (footerWa) {
        footerWa.href = `https://wa.me/${waNumber}`;
    }
}

/* تطبيق النصوص والألوان القادمة من Google Sheets فقط (مع الحفاظ على النصوص الافتراضية في HTML) */
function applySiteContent(incoming) {
    const parsed = normalizeContentData(incoming);
    siteContent = { ...defaultConfig, ...parsed };

    if (parsed.pageTitle) {
        document.title = parsed.pageTitle;
    }

    applyDynamicThemeColors(parsed);

    if (parsed.defaultTheme === 'light' || parsed.defaultTheme === 'dark') {
        if (!localStorage.getItem('theme')) {
            applyTheme(parsed.defaultTheme);
        }
    }

    document.querySelectorAll('[data-cms]').forEach((el) => {
        const key = el.getAttribute('data-cms');
        if (parsed[key] !== undefined && String(parsed[key]).trim() !== '') {
            el.textContent = parsed[key];
        }
    });

    document.querySelectorAll('[data-cms-img]').forEach((img) => {
        const key = img.getAttribute('data-cms-img');
        if (parsed[key] && String(parsed[key]).trim() !== '') {
            img.classList.remove('is-fallback');
            img.src = resolveImageUrl(parsed[key]);
        }
    });

    if (searchInput && parsed.searchPlaceholder) {
        searchInput.placeholder = parsed.searchPlaceholder;
    }

    updateWhatsappLinks();
}

/* أدوات مساعدة للمنتجات */
function getProductImage(product) {
    return resolveImageUrl(product.image);
}

function getProductId(product, index = 0) {
    return String(product.id ?? `${product.name || 'item'}-${index}`);
}

function parseBoolFlag(val) {
    if (typeof val === 'boolean') return val;
    if (typeof val === 'number') return val === 1;
    if (typeof val === 'string') {
        const s = val.trim().toLowerCase();
        return s === 'true' || s === '1' || s === 'yes' || s === 'نعم';
    }
    return false;
}

/* تحويل السعر لرقم وتنسيقه بالليرة السورية */
function parsePrice(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    const cleaned = String(val || '').replace(/[^\d.]/g, '');
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : 0;
}

function formatSYP(val) {
    const num = parsePrice(val);
    const formatted = Math.round(num).toLocaleString('en-US');
    return `${formatted} ل.س`;
}

function isProductOffer(product) {
    const price = parsePrice(product.price);
    const oldPrice = parsePrice(product.oldPrice || product.old_price);
    const hasOfferFlag = parseBoolFlag(product.isOffer) || parseBoolFlag(product.offer);
    const hasDiscountLabel = typeof product.discountLabel === 'string' && product.discountLabel.trim() !== '';
    return hasOfferFlag || hasDiscountLabel || (oldPrice > price && price > 0);
}

function buildWhatsAppLink(product, isOfferOrder = false) {
    const rawWa = (siteContent.whatsappNumber || defaultConfig.whatsappNumber).trim();
    const waNumber = rawWa.replace(/[^\d+]/g, '');
    const cleanName = product.name || 'العطر';
    const cleanPrice = formatSYP(product.price);
    const prefix = isOfferOrder ? 'مرحباً، أود الاستفادة من عرض عطر' : 'مرحباً، أود طلب عطر';
    const message = `${prefix} ${cleanName} بسعر ${cleanPrice}. أرجو تزويدي بتفاصيل التوصيل.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

/* المفضلة */
function updateFavUI() {
    favCountEl.textContent = favorites.length;
    favFilterBtn.classList.toggle('active', activeFilter === 'favorites');
}

function toggleFavorite(id) {
    const idx = favorites.indexOf(id);
    if (idx === -1) {
        favorites.push(id);
        showToast('تمت إضافة العطر إلى المفضلة');
    } else {
        favorites.splice(idx, 1);
        showToast('تمت إزالة العطر من المفضلة');
    }
    localStorage.setItem('rg_favorites', JSON.stringify(favorites));
    updateFavUI();
    applyFiltersAndRender();
}

favFilterBtn.addEventListener('click', () => {
    activeFilter = activeFilter === 'favorites' ? 'all' : 'favorites';
    syncFilterPills();
    updateFavUI();
    applyFiltersAndRender();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

/* الفلترة والبحث */
function syncFilterPills() {
    filterPills.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filter === activeFilter);
    });
}

filterPills.forEach((btn) => {
    btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        syncFilterPills();
        updateFavUI();
        applyFiltersAndRender();
    });
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    applyFiltersAndRender();
});

function applyFiltersAndRender() {
    const filtered = allProducts.filter((product, index) => {
        const id = getProductId(product, index);
        const matchesSearch =
            !searchQuery ||
            (product.name || '').toLowerCase().includes(searchQuery) ||
            (product.description || '').toLowerCase().includes(searchQuery);

        if (!matchesSearch) return false;
        if (activeFilter === 'offers') return isProductOffer(product);
        if (activeFilter === 'favorites') return favorites.includes(id);
        return true;
    });

    renderProducts(filtered);
}

/* عرض قسم العروض */
function renderOffers(products) {
    const offersContainer = document.getElementById('offers-container');
    offersContainer.innerHTML = '';

    let offerItems = products.filter(isProductOffer);
    if (!offerItems.length) {
        offerItems = fallbackProducts.filter(isProductOffer);
    }

    offerItems.slice(0, 3).forEach((product) => {
        const price = parsePrice(product.price);
        const oldPrice = parsePrice(product.oldPrice || product.old_price) || Math.round(price * 1.25);
        const discountPct = oldPrice > price ? Math.max(5, Math.round(((oldPrice - price) / oldPrice) * 100)) : 0;
        const badgeText = product.discountLabel || (discountPct > 0 ? `خصم ${discountPct}%` : 'عرض خاص');

        const card = document.createElement('article');
        card.className = 'offer-card reveal';
        card.innerHTML = `
            <div class="offer-card-media">
                <span class="offer-badge">${badgeText}</span>
                <img src="${getProductImage(product)}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';this.classList.add('is-fallback');" />
            </div>
            <div class="offer-card-body">
                <h3>${product.name}</h3>
                <p>${product.description || ''}</p>
                <div class="offer-price-row">
                    <span class="price-now">${formatSYP(price)}</span>
                    ${oldPrice > price ? `<span class="price-old">${formatSYP(oldPrice)}</span>` : ''}
                </div>
                <a class="btn-whatsapp" href="${buildWhatsAppLink(product, true)}" target="_blank" rel="noreferrer">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>اطلب العرض الآن</span>
                </a>
            </div>
        `;
        offersContainer.appendChild(card);
    });

    observeReveals();
}

/* عرض المنتجات */
function renderProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    if (!Array.isArray(products) || !products.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-face-smile" style="font-size:2rem;color:var(--gold);margin-bottom:10px;"></i>
                <p>لا توجد عطور مطابقة لبحثك أو الفلتر المحدد حالياً.</p>
            </div>
        `;
        return;
    }

    products.forEach((product, index) => {
        if (!product || !product.name) return;

        const id = getProductId(product, index);
        const isFav = favorites.includes(id);
        const isOffer = isProductOffer(product);
        const price = parsePrice(product.price);
        const oldPrice = parsePrice(product.oldPrice || product.old_price);
        const imgUrl = getProductImage(product);

        const card = document.createElement('article');
        card.className = 'product-card reveal';
        card.innerHTML = `
            <div class="product-media">
                <img src="${imgUrl}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';this.classList.add('is-fallback');" />
                <div class="product-top-actions">
                    <span class="tag-pill">${isOffer ? (product.discountLabel || 'عرض خاص') : 'أصلي 100%'}</span>
                    <button class="fav-btn ${isFav ? 'is-fav' : ''}" data-fav-id="${id}" aria-label="إضافة للمفضلة">
                        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                </div>
                <button class="quick-view-trigger" type="button" data-view-id="${id}">
                    <i class="fa-regular fa-eye"></i> معاينة سريعة
                </button>
            </div>
            <div class="product-body">
                <div class="product-head">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price-group">
                        <span class="product-price">${formatSYP(price)}</span>
                        ${oldPrice > price ? `<span class="product-old-price">${formatSYP(oldPrice)}</span>` : ''}
                    </div>
                </div>
                <p class="product-desc">${product.description || ''}</p>
                <a class="btn-whatsapp" href="${buildWhatsAppLink(product, isOffer)}" target="_blank" rel="noreferrer">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>اطلب عبر واتساب</span>
                </a>
            </div>
        `;

        card.querySelector('[data-fav-id]').addEventListener('click', () => toggleFavorite(id));
        card.querySelector('[data-view-id]').addEventListener('click', () => openQuickView(product));

        container.appendChild(card);
    });

    observeReveals();
}

/* نافذة المعاينة السريعة */
function openQuickView(product) {
    const price = parsePrice(product.price);
    const oldPrice = parsePrice(product.oldPrice || product.old_price);
    const isOffer = isProductOffer(product);

    modalBody.innerHTML = `
        <img class="modal-img" src="${getProductImage(product)}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';this.classList.add('is-fallback');" />
        <div class="modal-info">
            <span class="section-kicker"><i class="fa-solid fa-crown"></i> ${isOffer ? 'عرض حصري' : 'إصدار فاخر'}</span>
            <h3 id="modalTitle">${product.name}</h3>
            <p>${product.description || 'عطر فاخر بتركيبة ثابتة ومميزة.'}</p>
            <div class="offer-price-row" style="margin-bottom:8px;">
                <span class="price-now">${formatSYP(price)}</span>
                ${oldPrice > price ? `<span class="price-old">${formatSYP(oldPrice)}</span>` : ''}
            </div>
            <a class="btn-whatsapp" href="${buildWhatsAppLink(product, isOffer)}" target="_blank" rel="noreferrer">
                <i class="fa-brands fa-whatsapp"></i>
                <span>تأكيد الطلب عبر واتساب</span>
            </a>
        </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeQuickView() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeQuickView);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeQuickView();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeQuickView();
});

/* مؤقت العد التنازلي للعرض الرئيسي */
function startOfferCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    const storageKey = 'rg_offer_deadline';
    let deadline = Number(localStorage.getItem(storageKey));
    const now = Date.now();
    if (!deadline || deadline <= now) {
        deadline = now + (2 * 24 + 14) * 3600 * 1000;
        localStorage.setItem(storageKey, String(deadline));
    }

    function tick() {
        const diff = Math.max(0, deadline - Date.now());
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        daysEl.textContent = String(d).padStart(2, '0');
        hoursEl.textContent = String(h).padStart(2, '0');
        minsEl.textContent = String(m).padStart(2, '0');
        secsEl.textContent = String(s).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
}

/* مراقب حركات الظهور عند التمرير */
let revealObserver;
function observeReveals() {
    const targets = document.querySelectorAll('.reveal:not(.in-view)');
    if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('in-view'));
        return;
    }

    if (!revealObserver) {
        revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = Number(entry.target.dataset.delay || 0);
                        setTimeout(() => entry.target.classList.add('in-view'), delay);
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
    }

    targets.forEach((el) => revealObserver.observe(el));
}

/* قراءة ورقة من Google Sheets مباشرة عبر gviz مع دعم أسماء الأعمدة والترتيب الموضعي */
async function fetchGoogleSheetTab(sheetId, tabName) {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&headers=1&sheet=${encodeURIComponent(tabName)}&_t=${Date.now()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Failed to load sheet tab: ${tabName}`);
    const text = await res.text();
    const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*?)\);?\s*$/);
    if (!jsonMatch) throw new Error('Invalid gviz response');
    const parsed = JSON.parse(jsonMatch[1]);
    const rawCols = (parsed.table.cols || []).map((c) => (c.label || '').trim());
    const fallbackCols = tabName === 'products'
        ? ['id', 'name', 'description', 'price', 'oldPrice', 'discountLabel', 'isOffer', 'image']
        : ['key', 'value'];

    const cols = rawCols.map((lbl, idx) => lbl || fallbackCols[idx] || `col${idx}`);
    const rows = (parsed.table.rows || []).map((row) => {
        const obj = {};
        (row.c || []).forEach((cell, idx) => {
            const colName = cols[idx];
            if (colName) {
                const val = cell && cell.v !== null && cell.v !== undefined ? cell.v : '';
                obj[colName] = val;
            }
        });
        return obj;
    });

    if (tabName === 'products') {
        return rows.filter((r) => {
            const nameVal = String(r.name || '').trim();
            return nameVal !== '' && nameVal.toLowerCase() !== 'name';
        });
    }
    return rows.filter((r) => {
        const keyVal = String(r.key || '').trim();
        return keyVal !== '' && keyVal.toLowerCase() !== 'key';
    });
}

/* جلب النصوص والمنتجات ديناميكياً من Google Sheets */
async function loadSiteData() {
    updateWhatsappLinks();

    const cleanSheetId = GOOGLE_SHEET_ID && GOOGLE_SHEET_ID !== '1K8GGCXFO4q7U-JQN2XzOhFmpwTtICEMROidVqqbmhnU' ? GOOGLE_SHEET_ID : '';
    const activeSheetId = new URLSearchParams(window.location.search).get('sheetId') || cleanSheetId;
    let loadedContent = null;

    if (activeSheetId) {
        const [prodTab, contentTab] = await Promise.allSettled([
            fetchGoogleSheetTab(activeSheetId, 'products'),
            fetchGoogleSheetTab(activeSheetId, 'content')
        ]);

        if (prodTab.status === 'fulfilled' && Array.isArray(prodTab.value) && prodTab.value.length) {
            allProducts = prodTab.value;
        }
        if (contentTab.status === 'fulfilled' && Array.isArray(contentTab.value) && contentTab.value.length) {
            loadedContent = contentTab.value;
        }
    }

    if (!allProducts.length) {
        const [productsRes, contentRes] = await Promise.allSettled([
            fetch(API_URL, { cache: 'no-store' }),
            fetch(CONTENT_API_URL, { cache: 'no-store' })
        ]);

        if (productsRes.status === 'fulfilled' && productsRes.value.ok) {
            try {
                const data = await productsRes.value.json();
                if (Array.isArray(data) && data.length) {
                    allProducts = data;
                } else if (data && typeof data === 'object') {
                    if (Array.isArray(data.products) && data.products.length) {
                        allProducts = data.products;
                    }
                    if (data.content || data.settings) {
                        loadedContent = data.content || data.settings;
                    }
                }
            } catch (err) {
                console.warn('Error parsing products response:', err);
            }
        }

        if (!loadedContent && contentRes.status === 'fulfilled' && contentRes.value.ok) {
            try {
                const contentData = await contentRes.value.json();
                if (contentData && !contentData.error) {
                    loadedContent = contentData;
                }
            } catch (err) {
                console.warn('Optional content endpoint not active yet:', err);
            }
        }
    }

    if (!allProducts.length) {
        allProducts = fallbackProducts;
    }

    if (loadedContent) {
        applySiteContent(loadedContent);
    }

    renderOffers(allProducts);
    applyFiltersAndRender();
}

updateFavUI();
observeReveals();
startOfferCountdown();
loadSiteData();
