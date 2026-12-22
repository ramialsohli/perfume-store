const API_URL = 'https://script.google.com/macros/s/AKfycbzYORVsjwSYkABKFvKkoz7FC2wczyWv093tK1v6ZIr_HzmYXs9G0nNaXeNVpE0auF8IBw/exec';
const GOOGLE_SHEET_ID = '1K8GGCXFO4q7U-JQN2XzOhFmpwTtICEMROidVqqbmhnU'; // ط¶ط¹ ظ‡ظ†ط§ Sheet ID ط§ظ„ط°ظٹ ظٹظ†ط´ط¦ظ‡ طھط·ط¨ظٹظ‚ ط§ظ„ظ…ظˆط¨ط§ظٹظ„ ظ„ظ‚ط±ط§ط،ط© ط§ظ„ط¹ط·ظˆط± ظˆط§ظ„ظ†طµظˆطµ ظˆط§ظ„ط£ظ„ظˆط§ظ† ظ…ط¨ط§ط´ط±ط© ط¨ط¯ظˆظ† Apps Script
const CONTENT_API_URL = `${API_URL}?type=content`;
const FALLBACK_IMAGE = 'images/armazi.jpg';

const defaultContent = {
    pageTitle: 'Rebele Gauche | ط¯ط§ط± ط§ظ„ط¹ط·ظˆط± ط§ظ„ظپط§ط®ط±ط©',
    whatsappNumber: '+963993577995',
    whatsappDisplay: '+963 993 577 995',
    announcement1: 'ط¹ط±ظˆط¶ ظ…ظˆط³ظ…ظٹط© ط­طµط±ظٹط© طھطµظ„ ط¥ظ„ظ‰ 30% ط¹ظ„ظ‰ ط¨ط§ظ‚ط§طھ ط§ظ„ط¹ط·ظˆط± ط§ظ„ظپط§ط®ط±ط©',
    announcement2: 'طھظˆطµظٹظ„ ط³ط±ظٹط¹ ط®ظ„ط§ظ„ 48 ط³ط§ط¹ط© ظ…ط¹ طھط؛ظ„ظٹظپ ظ‡ط¯ط§ظٹط§ ظ…ط¬ط§ظ†ظٹ',
    announcement3: 'ط§ط³طھط´ط§ط±ط© ط¹ط·ط±ظٹط© ظ…ط¬ط§ظ†ظٹط© ط¹ط¨ط± ظˆط§طھط³ط§ط¨',
    brandName: 'REBELE GAUCHE',
    brandSubtitle: 'HAUTE PARFUMERIE',
    navHome: 'ط§ظ„ط±ط¦ظٹط³ظٹط©',
    navOffers: 'ط§ظ„ط¹ط±ظˆط¶',
    navProducts: 'ط§ظ„ظ…ط¬ظ…ظˆط¹ط©',
    navAbout: 'ظپظ„ط³ظپطھظ†ط§',
    navContact: 'طھظˆط§طµظ„',
    navCta: 'ط§ظƒطھط´ظپ ط§ظ„ط¹ط±ظˆط¶',
    heroBadge: 'ط¥طµط¯ط§ط±ط§طھ 2026 ط§ظ„ظپط§ط®ط±ط©',
    heroTitle: 'ط¹ط·ظˆط± طھظڈط­ظƒظ‰',
    heroTitleAccent: 'ظƒظ‚طµظٹط¯ط©ظچ ظ„ط§ طھظڈظ†ط³ظ‰',
    heroDesc: 'ظپظٹ Rebele Gauche ظ†ظ…ط²ط¬ ط£ظ†ط¯ط± ط®ظ„ط§طµط§طھ ط§ظ„ط¹ظˆط¯ ظˆط§ظ„ط²ظ‡ظˆط± ط§ظ„ظپط±ظ†ط³ظٹط© ظˆط§ظ„ط¹ظ†ط¨ط± ط§ظ„ط¯ط§ظپط¦طŒ ظ„ظ†ظ…ظ†ط­ظƒ طھظˆظ‚ظٹط¹ط§ظ‹ ط¹ط·ط±ظٹط§ظ‹ ظٹط±ط§ظپظ‚ ط­ط¶ظˆط±ظƒ ظˆظٹط¨ظ‚ظ‰ ظپظٹ ط§ظ„ط°ط§ظƒط±ط© ط·ظˆظٹظ„ط§ظ‹.',
    heroPrimaryBtn: 'ط§ط³طھظƒط´ظپ ط§ظ„ظ…ط¬ظ…ظˆط¹ط©',
    heroSecondaryBtn: 'ط¹ط±ظˆط¶ ط§ظ„ظٹظˆظ…',
    stat1Value: '+1,200',
    stat1Label: 'ط¹ظ…ظٹظ„ ظٹط«ظ‚ ط¨ط°ظˆظ‚ظ†ط§',
    stat2Value: '48 ط³ط§ط¹ط©',
    stat2Label: 'ط´ط­ظ† ظˆطھظˆطµظٹظ„ ط³ط±ظٹط¹',
    stat3Value: '4.9 âک…',
    stat3Label: 'طھظ‚ظٹظٹظ… ط§ظ„ط¹ظ…ظ„ط§ط،',
    heroShowcaseImg: 'armazi.jpg',
    heroBadgeTopLabel: 'ط§ظ„ط£ظƒط«ط± ط·ظ„ط¨ط§ظ‹',
    heroBadgeTopTitle: 'Velvet Oud',
    heroBadgeBottomLabel: 'ط¹ط±ط¶ ط®ط§طµ ظ„ظپطھط±ط© ظ…ط­ط¯ظˆط¯ط©',
    heroBadgeBottomTitle: 'ط®طµظ… ظٹطµظ„ ط¥ظ„ظ‰ 25%',
    offersKicker: 'ط¹ط±ظˆط¶ ط­طµط±ظٹط©',
    offersTitle: 'ط¹ط±ظˆط¶ ظˆط¨ط§ظ‚ط§طھ Rebele Gauche',
    offersSubtitle: 'طھط´ظƒظٹظ„ط© ظ…ظ†طھظ‚ط§ط© ط¨ط£ط³ط¹ط§ط± ط§ط³طھط«ظ†ط§ط¦ظٹط© ظ„ظپطھط±ط© ظ…ط­ط¯ظˆط¯ط© â€” ط§ط·ظ„ط¨ظ‡ط§ ظ…ط¨ط§ط´ط±ط© ط¹ط¨ط± ظˆط§طھط³ط§ط¨ ظ‚ط¨ظ„ ظ†ظپط§ط¯ ط§ظ„ظƒظ…ظٹط©.',
    featuredOfferTag: 'ط¹ط±ط¶ ط§ظ„ط«ظ†ط§ط¦ظٹ ط§ظ„ظپط§ط®ط± â€¢ ظˆظپط± 30$',
    featuredOfferTitle: 'ط¨ط§ظ‚ط© ط§ظ„ط³ط­ط± ط§ظ„ط´ط±ظ‚ظٹ ظˆط§ظ„ظپط±ظ†ط³ظٹ',
    featuredOfferDesc: 'ط§ط­طµظ„ ط¹ظ„ظ‰ ط¹ط·ط±ظٹظ† ط¨ط­ط¬ظ… 100 ظ…ظ„ ظ…ظ† ط§ط®طھظٹط§ط±ظƒ (ط§ظ„ط¹ظˆط¯ ط§ظ„ظ…ط®ظ…ظ„ظٹ + ظ†ط³ظٹظ… ط§ظ„ظ…ط­ظٹط·) ظ…ط¹ طھط؛ظ„ظٹظپ ظ‡ط¯ط§ظٹط§ ظپط§ط®ط± ظˆطھظˆطµظٹظ„ ظ…ط¬ط§ظ†ظٹ ط¥ظ„ظ‰ ط¨ط§ط¨ ظ…ظ†ط²ظ„ظƒ.',
    featuredOfferPrice: '139.00 $',
    featuredOfferOldPrice: '169.00 $',
    featuredOfferDiscount: 'ظˆظپط± 18%',
    featuredOfferBtn: 'ط§ط­ط¬ط² ط§ظ„ط¨ط§ظ‚ط© ط§ظ„ط¢ظ†',
    featuredOfferImg: '40Notes.jpg',
    featuredOfferRibbon: 'LIMITED EDITION',
    productsKicker: 'ط§ظ„ظƒظˆظ„ظƒط´ظ† ط§ظ„ظƒط§ظ…ظ„',
    productsTitle: 'ظ…ط¬ظ…ظˆط¹ط© ط§ظ„ط¹ط·ظˆط± ط§ظ„ظ…ط®طھط§ط±ط©',
    productsSubtitle: 'طھطµظپط­ ط¬ظ…ظٹط¹ ط§ظ„ط¹ط·ظˆط± ط§ظ„ظ…طھظˆظپط±ط© ظ„ط¯ظٹظ†ط§طŒ ظˆط§ط­ظپط¸ ظ…ظپط¶ظ„طھظƒ ط£ظˆ ط§ط·ظ„ط¨ ظ…ط¨ط§ط´ط±ط© ط¨ط¶ط؛ط·ط© ط²ط±.',
    searchPlaceholder: 'ط§ط¨ط­ط« ط¨ط§ط³ظ… ط§ظ„ط¹ط·ط± ط£ظˆ ط§ظ„ظ†ظˆطھط§طھ ط§ظ„ط¹ط·ط±ظٹط©...',
    filterAll: 'ط§ظ„ظƒظ„',
    filterOffers: 'ط¹ط±ظˆط¶ ظپظ‚ط·',
    filterFavorites: 'ط§ظ„ظ…ظپط¶ظ„ط©',
    aboutKicker: 'ظ„ظ…ط§ط°ط§ Rebele Gaucheطں',
    aboutTitle: 'طھظپط§طµظٹظ„ طھطµظ†ط¹ ط§ظ„ظپط§ط±ظ‚',
    aboutSubtitle: 'ظ†ط¹طھظ†ظٹ ط¨ظƒظ„ طھظپطµظٹظ„ط© ظ…ظ† ظ„ط­ط¸ط© ط§ط®طھظٹط§ط± ط§ظ„ط¹ط·ط± ظˆط­طھظ‰ ظˆطµظˆظ„ظ‡ ظ…ط؛ظ„ظپط§ظ‹ ط¨ط£ظ†ط§ظ‚ط© ط¨ظٹظ† ظٹط¯ظٹظƒ.',
    benefit1Title: 'طھط±ظƒظٹط¨ط§طھ ط¹ط§ظ„ظٹط© ط§ظ„ط«ط¨ط§طھ',
    benefit1Desc: 'ط²ظٹظˆطھ ط¹ط·ط±ظٹط© ظ†ظ‚ظٹط© ط¨طھط±ظƒظٹط² Eau de Parfum طھط¯ظˆظ… ط·ظˆظٹظ„ط§ظ‹ ظˆطھظ…ظ†ط­ظƒ ظپظˆط­ط§ظ†ط§ظ‹ ظ…طھظˆط§ط²ظ†ط§ظ‹ ط·ظˆط§ظ„ ط§ظ„ظٹظˆظ….',
    benefit2Title: 'طھط؛ظ„ظٹظپ ظ‡ط¯ط§ظٹط§ ظپط§ط®ط±',
    benefit2Desc: 'ظƒظ„ ط²ط¬ط§ط¬ط© طھطµظ„ ظپظٹ ط¹ظ„ط¨ط© ط£ظ†ظٹظ‚ط© ط¬ط§ظ‡ط²ط© ظ„ظ„ط¥ظ‡ط¯ط§ط، ظ…ط¹ ط¥ظ…ظƒط§ظ†ظٹط© ط¥ط¶ط§ظپط© ط¨ط·ط§ظ‚ط© ط¥ظ‡ط¯ط§ط، ظ…ط®طµطµط©.',
    benefit3Title: 'ط§ط³طھط´ط§ط±ط© ط¹ط·ط±ظٹط© ظ…ط¬ط§ظ†ظٹط©',
    benefit3Desc: 'ظ…ط­طھط§ط± ظپظٹ ط§ظ„ط§ط®طھظٹط§ط±طں ظپط±ظٹظ‚ظ†ط§ ظٹط³ط§ط¹ط¯ظƒ ط¹ط¨ط± ظˆط§طھط³ط§ط¨ ظ„ط§ط®طھظٹط§ط± ط§ظ„ط¹ط·ط± ط§ظ„ط£ظ†ط³ط¨ ظ„ط´ط®طµظٹطھظƒ ظˆظ…ظ†ط§ط³ط¨طھظƒ.',
    ctaKicker: 'ط·ظ„ط¨ ط®ط§طµ',
    ctaTitle: 'طھط¨ط­ط« ط¹ظ† ط¹ط·ط± ظ…ط¹ظٹظ† ط£ظˆ ظ‡ط¯ظٹط© ظ…ظ…ظٹط²ط©طں',
    ctaDesc: 'ط£ط±ط³ظ„ ظ„ظ†ط§ ط§ط³ظ… ط§ظ„ط¹ط·ط± ط£ظˆ ط§ظ„ظ…ظٹط²ط§ظ†ظٹط© ظˆط³ظ†ط±ط´ط­ ظ„ظƒ ط£ظپط¶ظ„ ط§ظ„ط®ظٹط§ط±ط§طھ ظˆط§ظ„ط¹ط±ظˆط¶ ط§ظ„ظ…طھط§ط­ط© ظپظˆط±ط§ظ‹.',
    ctaBtn: 'طھط­ط¯ط« ظ…ط¹ظ†ط§ ط§ظ„ط¢ظ†',
    ctaWhatsappMsg: 'ظ…ط±ط­ط¨ط§ظ‹طŒ ط£ط±ظٹط¯ ط§ط³طھط´ط§ط±ط© ط¹ط·ط±ظٹط© ظ„ط§ط®طھظٹط§ط± ط¹ط·ط± ظ…ظ†ط§ط³ط¨',
    featuredOfferWhatsappMsg: 'ظ…ط±ط­ط¨ط§ظ‹طŒ ط£ط±ظٹط¯ ط·ظ„ط¨ ط¨ط§ظ‚ط© ط§ظ„ط³ط­ط± ط§ظ„ط´ط±ظ‚ظٹ ظˆط§ظ„ظپط±ظ†ط³ظٹ ط¨ط³ط¹ط± 139 ط¯ظˆظ„ط§ط±',
    footerDesc: 'ظ…طھط¬ط± ظ…طھط®طµطµ ظپظٹ ط£ط±ظ‚ظ‰ ط§ظ„ط¹ط·ظˆط± ط§ظ„ط¹ط§ظ„ظ…ظٹط© ظˆط§ظ„ط´ط±ظ‚ظٹط© ط¨ظ„ظ…ط³ط© ظپط§ط®ط±ط© ظˆطھط¬ط±ط¨ط© طھط³ظˆظ‚ ط³ظ„ط³ط© ط¹ط¨ط± ظˆط§طھط³ط§ط¨.',
    footerLinksTitle: 'ط±ظˆط§ط¨ط· ط³ط±ظٹط¹ط©',
    footerContactTitle: 'طھظˆط§طµظ„ ظ…ط¨ط§ط´ط±',
    footerNote: 'ظ…طھط§ط­ظˆظ† ظٹظˆظ…ظٹط§ظ‹ ظ„ظ„ط±ط¯ ط¹ظ„ظ‰ ط§ط³طھظپط³ط§ط±ط§طھظƒظ…',
    copyrightText: 'آ© 2026 Rebele Gauche. ط¬ظ…ظٹط¹ ط§ظ„ط­ظ‚ظˆظ‚ ظ…ط­ظپظˆط¸ط©.'
};

const fallbackProducts = [
    {
        id: 1,
        name: 'Midnight Rose',
        description: 'ط®ظ„ط·ط© ط³ط§ط­ط±ط© طھط¬ظ…ط¹ ط¨ظٹظ† ط§ظ„ظˆط±ط¯ط© ط§ظ„ط¯ط§ظپط¦ط© ظˆط§ظ„ط¹ظˆط¯ ظˆط§ظ„ظپط§ظ†ظٹظ„ط§ ط§ظ„ظپط§ط®ط±ط©.',
        price: 89.99,
        oldPrice: 115.00,
        discountLabel: 'ط®طµظ… 22%',
        isOffer: true,
        image: 'armazi.jpg'
    },
    {
        id: 2,
        name: 'Ocean Breeze',
        description: 'ط±ط§ط¦ط­ط© ط¨ط­ط±ظٹط© ظ…ظ†ط¹ط´ط© ظ…ط¹ ظ„ظ…ط³ط§طھ ظ…ظ† ط§ظ„ط¨ط±ط؛ظ…ظˆطھ ظˆط§ظ„ظ„ظٹظ…ظˆظ† ظˆظ…ظ„ط­ ط§ظ„ط¨ط­ط±.',
        price: 79.99,
        image: 'chanel_eau-de-perfum.jpg'
    },
    {
        id: 3,
        name: 'Golden Amber',
        description: 'ط¯ط±ط¬ط§طھ ط¯ط§ظپط¦ط© ظ…ظ† ط§ظ„ط¹ظ†ط¨ط± ط§ظ„ط°ظ‡ط¨ظٹ ظˆط®ط´ط¨ ط§ظ„طµظ†ط¯ظ„ ظˆط§ظ„ظپط§ظ†ظٹظ„ط§ ط§ظ„ط­ظ„ظˆط©.',
        price: 99.99,
        oldPrice: 125.00,
        discountLabel: 'ط¹ط±ط¶ ط®ط§طµ',
        isOffer: true,
        image: '40Notes.jpg'
    },
    {
        id: 4,
        name: 'Velvet Oud',
        description: 'ط¹ظˆط¯ ط؛ظ†ظٹ ظ…ط¹ ط§ظ„ط²ط¹ظپط±ط§ظ† ط§ظ„ظپط§ط®ط± ظˆط§ظ„ط¬ظ„ط¯ ظپظٹ طھط±ظƒظٹط¨ط© ظ…ظ„ظƒظٹط© ط«ط§ط¨طھط©.',
        price: 129.99,
        image: 'CitrusBloom.jpg'
    },
    {
        id: 5,
        name: 'Citrus Bloom',
        description: 'ط¨ط±طھظ‚ط§ظ„ ظ…ظ†ط¹ط´ ظ…ط¹ ط§ظ„ظٹط§ط³ظ…ظٹظ† ط§ظ„ط£ط¨ظٹط¶ ظˆط§ظ„ظ…ط³ظƒ ظ„ط¥ط´ط¹ط§ط¹ ظ†ظ‡ط§ط±ظٹ ظ„ط·ظٹظپ.',
        price: 69.99,
        oldPrice: 85.00,
        discountLabel: 'ظˆظپط± 18%',
        isOffer: true,
        image: 'dolce&gabbna.jpg'
    },
    {
        id: 6,
        name: 'Midnight Jasmine',
        description: 'ظٹط§ط³ظ…ظٹظ† ط§ط³طھظˆط§ط¦ظٹ ظ…ط¹ ط§ظ„ط¬ط§ط±ط¯ظٹظ†ظٹط§ ظˆط§ظ„ظ…ط³ظƒ ط§ظ„ط£ط¨ظٹط¶ ظ„ظ†ط¹ظˆظ…ط© طھط¯ظˆظ… ط·ظˆظٹظ„ط§ظ‹.',
        price: 160.99,
        image: 'pink-space.jpg'
    }
];

let siteContent = { ...defaultContent };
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

/* ط§ظ„ط«ظٹظ… */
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

/* ظ‚ط§ط¦ظ…ط© ط§ظ„ظ…ظˆط¨ط§ظٹظ„ ظˆط¸ظ„ ط§ظ„ظ‡ظٹط¯ط± */
mobileMenuBtn.addEventListener('click', () => {
    mobileDrawer.classList.toggle('open');
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
});

window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 24);
});

/* ط¥ط´ط¹ط§ط± Toast */
let toastTimer;
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* طھط­ظˆظٹظ„ ط¨ظٹط§ظ†ط§طھ ط§ظ„ظ…ط­طھظˆظ‰ ظ…ظ† Google Sheets ط¥ظ„ظ‰ ظƒط§ط¦ظ† ظ…ظˆط­ط¯ */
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
    return `images/${encodeURI(raw)}`;
}

/* طھط·ط¨ظٹظ‚ ط§ظ„ظ†طµظˆطµ ط§ظ„ط¯ظٹظ†ط§ظ…ظٹظƒظٹط© ط¹ظ„ظ‰ ط§ظ„طµظپط­ط© */
function applySiteContent(incoming) {
    siteContent = { ...defaultContent, ...normalizeContentData(incoming) };

    if (siteContent.pageTitle) {
        document.title = siteContent.pageTitle;
    }

    const colorVarMap = {
        themeBg: '--bg',
        themeBgElevated: '--bg-elevated',
        themeBgSoft: '--bg-soft',
        themeText: '--text',
        themeMuted: '--muted',
        themeGold: '--gold',
        themeGoldLight: '--gold-light',
        themeGoldDark: '--gold-dark'
    };

    Object.entries(colorVarMap).forEach(([key, cssVar]) => {
        if (siteContent[key] && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(siteContent[key].trim())) {
            const hex = siteContent[key].trim();
            document.documentElement.style.setProperty(cssVar, hex);
            document.body.style.setProperty(cssVar, hex);
        }
    });

    if (siteContent.defaultTheme === 'light' || siteContent.defaultTheme === 'dark') {
        if (!localStorage.getItem('theme')) {
            applyTheme(siteContent.defaultTheme);
        }
    }

    document.querySelectorAll('[data-cms]').forEach((el) => {
        const key = el.getAttribute('data-cms');
        if (siteContent[key] !== undefined && siteContent[key] !== '') {
            el.textContent = siteContent[key];
        }
    });

    document.querySelectorAll('[data-cms-img]').forEach((img) => {
        const key = img.getAttribute('data-cms-img');
        if (siteContent[key]) {
            img.src = resolveImageUrl(siteContent[key]);
        }
    });

    if (searchInput && siteContent.searchPlaceholder) {
        searchInput.placeholder = siteContent.searchPlaceholder;
    }

    const rawWa = (siteContent.whatsappNumber || defaultContent.whatsappNumber).trim();
    const waNumber = rawWa.replace(/[^\d+]/g, '');
    if (!siteContent.whatsappDisplay && rawWa) {
        document.querySelectorAll('[data-cms="whatsappDisplay"]').forEach((el) => {
            el.textContent = rawWa;
        });
    }
    const featuredBtn = document.getElementById('featuredOfferBtn');
    const ctaBtn = document.getElementById('ctaWhatsappBtn');
    const footerWa = document.getElementById('footerWhatsappLink');

    if (featuredBtn) {
        featuredBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(siteContent.featuredOfferWhatsappMsg)}`;
    }
    if (ctaBtn) {
        ctaBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(siteContent.ctaWhatsappMsg)}`;
    }
    if (footerWa) {
        footerWa.href = `https://wa.me/${waNumber}`;
    }
}

/* ط£ط¯ظˆط§طھ ظ…ط³ط§ط¹ط¯ط© ظ„ظ„ظ…ظ†طھط¬ط§طھ */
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
        return s === 'true' || s === '1' || s === 'yes' || s === 'ظ†ط¹ظ…';
    }
    return false;
}

function isProductOffer(product) {
    const price = Number(product.price || 0);
    const oldPrice = Number(product.oldPrice || product.old_price || 0);
    const hasOfferFlag = parseBoolFlag(product.isOffer) || parseBoolFlag(product.offer);
    const hasDiscountLabel = typeof product.discountLabel === 'string' && product.discountLabel.trim() !== '';
    return hasOfferFlag || hasDiscountLabel || (oldPrice > price && price > 0);
}

function buildWhatsAppLink(product, isOfferOrder = false) {
    const rawWa = (siteContent.whatsappNumber || defaultContent.whatsappNumber).trim();
    const waNumber = rawWa.replace(/[^\d+]/g, '');
    const cleanName = product.name || 'ط§ظ„ط¹ط·ط±';
    const cleanPrice = Number(product.price || 0).toFixed(2);
    const prefix = isOfferOrder ? 'ظ…ط±ط­ط¨ط§ظ‹طŒ ط£ظˆط¯ ط§ظ„ط§ط³طھظپط§ط¯ط© ظ…ظ† ط¹ط±ط¶ ط¹ط·ط±' : 'ظ…ط±ط­ط¨ط§ظ‹طŒ ط£ظˆط¯ ط·ظ„ط¨ ط¹ط·ط±';
    const message = `${prefix} ${cleanName} ط¨ط³ط¹ط± ${cleanPrice} ط¯ظˆظ„ط§ط±. ط£ط±ط¬ظˆ طھط²ظˆظٹط¯ظٹ ط¨طھظپط§طµظٹظ„ ط§ظ„طھظˆطµظٹظ„.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

/* ط§ظ„ظ…ظپط¶ظ„ط© */
function updateFavUI() {
    favCountEl.textContent = favorites.length;
    favFilterBtn.classList.toggle('active', activeFilter === 'favorites');
}

function toggleFavorite(id) {
    const idx = favorites.indexOf(id);
    if (idx === -1) {
        favorites.push(id);
        showToast('طھظ…طھ ط¥ط¶ط§ظپط© ط§ظ„ط¹ط·ط± ط¥ظ„ظ‰ ط§ظ„ظ…ظپط¶ظ„ط©');
    } else {
        favorites.splice(idx, 1);
        showToast('طھظ…طھ ط¥ط²ط§ظ„ط© ط§ظ„ط¹ط·ط± ظ…ظ† ط§ظ„ظ…ظپط¶ظ„ط©');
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

/* ط§ظ„ظپظ„طھط±ط© ظˆط§ظ„ط¨ط­ط« */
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

/* ط¹ط±ط¶ ظ‚ط³ظ… ط§ظ„ط¹ط±ظˆط¶ */
function renderOffers(products) {
    const offersContainer = document.getElementById('offers-container');
    offersContainer.innerHTML = '';

    let offerItems = products.filter(isProductOffer);
    if (!offerItems.length) {
        offerItems = fallbackProducts.filter(isProductOffer);
    }

    offerItems.slice(0, 3).forEach((product) => {
        const price = Number(product.price || 0);
        const oldPrice = Number(product.oldPrice || product.old_price || (price * 1.25));
        const discountPct = Math.max(5, Math.round(((oldPrice - price) / oldPrice) * 100));
        const badgeText = product.discountLabel || `ط®طµظ… ${discountPct}%`;

        const card = document.createElement('article');
        card.className = 'offer-card reveal';
        card.innerHTML = `
            <div class="offer-card-media">
                <span class="offer-badge">${badgeText}</span>
                <img src="${getProductImage(product)}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
            </div>
            <div class="offer-card-body">
                <h3>${product.name}</h3>
                <p>${product.description || ''}</p>
                <div class="offer-price-row">
                    <span class="price-now">${price.toFixed(2)} $</span>
                    <span class="price-old">${oldPrice.toFixed(2)} $</span>
                </div>
                <a class="btn-whatsapp" href="${buildWhatsAppLink(product, true)}" target="_blank" rel="noreferrer">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>ط§ط·ظ„ط¨ ط§ظ„ط¹ط±ط¶ ط§ظ„ط¢ظ†</span>
                </a>
            </div>
        `;
        offersContainer.appendChild(card);
    });

    observeReveals();
}

/* ط¹ط±ط¶ ط§ظ„ظ…ظ†طھط¬ط§طھ */
function renderProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    if (!Array.isArray(products) || !products.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-face-smile" style="font-size:2rem;color:var(--gold);margin-bottom:10px;"></i>
                <p>ظ„ط§ طھظˆط¬ط¯ ط¹ط·ظˆط± ظ…ط·ط§ط¨ظ‚ط© ظ„ط¨ط­ط«ظƒ ط£ظˆ ط§ظ„ظپظ„طھط± ط§ظ„ظ…ط­ط¯ط¯ ط­ط§ظ„ظٹط§ظ‹.</p>
            </div>
        `;
        return;
    }

    products.forEach((product, index) => {
        if (!product || !product.name) return;

        const id = getProductId(product, index);
        const isFav = favorites.includes(id);
        const isOffer = isProductOffer(product);
        const price = Number(product.price || 0);
        const oldPrice = Number(product.oldPrice || product.old_price || 0);
        const imgUrl = getProductImage(product);

        const card = document.createElement('article');
        card.className = 'product-card reveal';
        card.innerHTML = `
            <div class="product-media">
                <img src="${imgUrl}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                <div class="product-top-actions">
                    <span class="tag-pill">${isOffer ? (product.discountLabel || 'ط¹ط±ط¶ ط®ط§طµ') : 'ط£طµظ„ظٹ 100%'}</span>
                    <button class="fav-btn ${isFav ? 'is-fav' : ''}" data-fav-id="${id}" aria-label="ط¥ط¶ط§ظپط© ظ„ظ„ظ…ظپط¶ظ„ط©">
                        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                </div>
                <button class="quick-view-trigger" type="button" data-view-id="${id}">
                    <i class="fa-regular fa-eye"></i> ظ…ط¹ط§ظٹظ†ط© ط³ط±ظٹط¹ط©
                </button>
            </div>
            <div class="product-body">
                <div class="product-head">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price-group">
                        <span class="product-price">${price.toFixed(2)} $</span>
                        ${oldPrice > price ? `<span class="product-old-price">${oldPrice.toFixed(2)} $</span>` : ''}
                    </div>
                </div>
                <p class="product-desc">${product.description || ''}</p>
                <a class="btn-whatsapp" href="${buildWhatsAppLink(product, isOffer)}" target="_blank" rel="noreferrer">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>ط§ط·ظ„ط¨ ط¹ط¨ط± ظˆط§طھط³ط§ط¨</span>
                </a>
            </div>
        `;

        card.querySelector('[data-fav-id]').addEventListener('click', () => toggleFavorite(id));
        card.querySelector('[data-view-id]').addEventListener('click', () => openQuickView(product));

        container.appendChild(card);
    });

    observeReveals();
}

/* ظ†ط§ظپط°ط© ط§ظ„ظ…ط¹ط§ظٹظ†ط© ط§ظ„ط³ط±ظٹط¹ط© */
function openQuickView(product) {
    const price = Number(product.price || 0);
    const oldPrice = Number(product.oldPrice || product.old_price || 0);
    const isOffer = isProductOffer(product);

    modalBody.innerHTML = `
        <img class="modal-img" src="${getProductImage(product)}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        <div class="modal-info">
            <span class="section-kicker"><i class="fa-solid fa-crown"></i> ${isOffer ? 'ط¹ط±ط¶ ط­طµط±ظٹ' : 'ط¥طµط¯ط§ط± ظپط§ط®ط±'}</span>
            <h3 id="modalTitle">${product.name}</h3>
            <p>${product.description || 'ط¹ط·ط± ظپط§ط®ط± ط¨طھط±ظƒظٹط¨ط© ط«ط§ط¨طھط© ظˆظ…ظ…ظٹط²ط©.'}</p>
            <div class="offer-price-row" style="margin-bottom:8px;">
                <span class="price-now">${price.toFixed(2)} $</span>
                ${oldPrice > price ? `<span class="price-old">${oldPrice.toFixed(2)} $</span>` : ''}
            </div>
            <a class="btn-whatsapp" href="${buildWhatsAppLink(product, isOffer)}" target="_blank" rel="noreferrer">
                <i class="fa-brands fa-whatsapp"></i>
                <span>طھط£ظƒظٹط¯ ط§ظ„ط·ظ„ط¨ ط¹ط¨ط± ظˆط§طھط³ط§ط¨</span>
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

/* ظ…ط¤ظ‚طھ ط§ظ„ط¹ط¯ ط§ظ„طھظ†ط§ط²ظ„ظٹ ظ„ظ„ط¹ط±ط¶ ط§ظ„ط±ط¦ظٹط³ظٹ */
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

/* ظ…ط±ط§ظ‚ط¨ ط­ط±ظƒط§طھ ط§ظ„ط¸ظ‡ظˆط± ط¹ظ†ط¯ ط§ظ„طھظ…ط±ظٹط± */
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

/* ظ‚ط±ط§ط،ط© ظˆط±ظ‚ط© ظ…ظ† Google Sheets ظ…ط¨ط§ط´ط±ط© ط¹ط¨ط± gviz ط¹ظ†ط¯ طھظˆظپط± GOOGLE_SHEET_ID */
async function fetchGoogleSheetTab(sheetId, tabName) {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&headers=1&sheet=${encodeURIComponent(tabName)}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Failed to load sheet tab: ${tabName}`);
    const text = await res.text();
    const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*?)\);?\s*$/);
    if (!jsonMatch) throw new Error('Invalid gviz response');
    const parsed = JSON.parse(jsonMatch[1]);
    const cols = (parsed.table.cols || []).map((c) => (c.label || c.id || '').trim());
    return (parsed.table.rows || []).map((row) => {
        const obj = {};
        (row.c || []).forEach((cell, idx) => {
            const colName = cols[idx];
            if (colName) {
                obj[colName] = cell && cell.v !== null && cell.v !== undefined ? cell.v : '';
            }
        });
        return obj;
    });
}

/* ط¬ظ„ط¨ ط§ظ„ظ†طµظˆطµ ظˆط§ظ„ظ…ظ†طھط¬ط§طھ ط¯ظٹظ†ط§ظ…ظٹظƒظٹط§ظ‹ ظ…ظ† Google Sheets */
async function loadSiteData() {
    applySiteContent(defaultContent);

    const activeSheetId = new URLSearchParams(window.location.search).get('sheetId') || GOOGLE_SHEET_ID;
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
