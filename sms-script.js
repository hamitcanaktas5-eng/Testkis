// Hamburger Menü
const hamburger = document.getElementById('hamburger');
const menuOverlay = document.getElementById('menu-overlay');
const closeMenu = document.getElementById('close-menu');

hamburger.addEventListener('click', () => {
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Sayfanın kaydırılmasını engelle
});

closeMenu.addEventListener('click', () => {
    menuOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; // Kaydırmayı geri aç
});

// Menü linklerine tıklanınca menüyü kapat
const menuLinks = document.querySelectorAll('.menu-link');
menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Varsayılan davranışı engelle
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Menü overlay dışına tıklanınca menüyü kapat
menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay) {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Destek Balonu
const supportBubble = document.getElementById('support-bubble');
const supportModal = document.getElementById('support-modal');
const closeSupportBtn = document.getElementById('close-support');

supportBubble.addEventListener('click', () => {
    supportModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeSupportBtn.addEventListener('click', () => {
    supportModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Modal dışına tıklanınca kapat
supportModal.addEventListener('click', (e) => {
    if (e.target === supportModal) {
        supportModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Satın Alma İşlemleri
const buyButtons = document.querySelectorAll('.buy-button');
const bulkButtons = document.querySelectorAll('.bulk-button');
const purchaseModal = document.getElementById('purchase-modal');
const closePurchaseBtn = document.getElementById('close-purchase');
const selectedServiceSpan = document.getElementById('selected-service');
const selectedPriceSpan = document.getElementById('selected-price');

// Normal satın alma butonları
buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const serviceName = button.getAttribute('data-service');
        const servicePrice = button.getAttribute('data-price');
        
        selectedServiceSpan.textContent = serviceName;
        selectedPriceSpan.textContent = servicePrice;
        
        purchaseModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Toplu sipariş butonları
bulkButtons.forEach(button => {
    button.addEventListener('click', () => {
        const serviceName = button.getAttribute('data-service');
        const servicePrice = button.getAttribute('data-price');
        
        selectedServiceSpan.textContent = serviceName;
        selectedPriceSpan.textContent = servicePrice;
        
        purchaseModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

closePurchaseBtn.addEventListener('click', () => {
    purchaseModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Satın alma modal dışına tıklanınca kapat
purchaseModal.addEventListener('click', (e) => {
    if (e.target === purchaseModal) {
        purchaseModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ESC tuşu ile modalları kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        menuOverlay.classList.remove('active');
        supportModal.classList.remove('active');
        purchaseModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Destek balonunu ekrandan bağımsız hareket ettirme (sürükleme özelliği)
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

supportBubble.addEventListener('mousedown', dragStart);
supportBubble.addEventListener('touchstart', dragStart);

document.addEventListener('mousemove', drag);
document.addEventListener('touchmove', drag);

document.addEventListener('mouseup', dragEnd);
document.addEventListener('touchend', dragEnd);

function dragStart(e) {
    if (e.type === 'touchstart') {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
    } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
    }

    if (e.target === supportBubble) {
        isDragging = true;
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();

        if (e.type === 'touchmove') {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, supportBubble);
    }
}

function dragEnd(e) {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
}

function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
}

// Smooth scroll için
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Sayfa yüklendiğinde animasyonları başlat
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
