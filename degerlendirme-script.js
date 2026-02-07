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

// Satın Alma İşlemleri - Değerlendirme sayfasında yok
// (Bu kodlar SMM'den kopyalandı ama bu sayfada kullanılmıyor)

// Yıldız Puanlama Sistemi
const stars = document.querySelectorAll('.star');
const ratingInput = document.getElementById('rating');
const ratingError = document.getElementById('rating-error');

stars.forEach(star => {
    star.addEventListener('click', () => {
        const value = star.getAttribute('data-value');
        ratingInput.value = value;
        ratingError.classList.remove('show');
        
        // Tüm yıldızları temizle
        stars.forEach(s => s.classList.remove('active'));
        
        // Seçilen ve önceki yıldızları aktif yap
        stars.forEach(s => {
            if (s.getAttribute('data-value') <= value) {
                s.classList.add('active');
            }
        });
    });
    
    // Hover efekti
    star.addEventListener('mouseenter', () => {
        const value = star.getAttribute('data-value');
        stars.forEach(s => {
            if (s.getAttribute('data-value') <= value) {
                s.style.color = '#ffc107';
            } else {
                s.style.color = '#ddd';
            }
        });
    });
});

// Mouse çıkınca seçili yıldızları göster
document.getElementById('star-rating').addEventListener('mouseleave', () => {
    const currentRating = ratingInput.value;
    stars.forEach(s => {
        if (s.getAttribute('data-value') <= currentRating) {
            s.style.color = '#ffc107';
        } else {
            s.style.color = '#ddd';
        }
    });
});

// Yorum Formu Gönderimi
const reviewForm = document.getElementById('review-form');

reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const rating = ratingInput.value;
    
    // Puan kontrolü
    if (rating === '0' || rating === '') {
        ratingError.classList.add('show');
        return;
    }
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const comment = document.getElementById('comment').value;
    
    // Başarılı mesajı göster
    alert(`Yorumunuz başarıyla gönderildi!\n\nYorumunuz incelendikten sonra yayınlanacaktır.\nDurum sorgusu için e-posta adresinizi kullanabilirsiniz: ${email}`);
    
    // Formu temizle
    reviewForm.reset();
    ratingInput.value = '0';
    stars.forEach(s => {
        s.classList.remove('active');
        s.style.color = '#ddd';
    });
});

// Sorgu Modalı
const queryButton = document.getElementById('query-button');
const queryModal = document.getElementById('query-modal');
const closeQueryBtn = document.getElementById('close-query');

queryButton.addEventListener('click', () => {
    queryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeQueryBtn.addEventListener('click', () => {
    queryModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('query-results').style.display = 'none';
});

queryModal.addEventListener('click', (e) => {
    if (e.target === queryModal) {
        queryModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        document.getElementById('query-results').style.display = 'none';
    }
});

// Sorgu Formu (TEST VERİLERİ)
const queryForm = document.getElementById('query-form');
const queryResults = document.getElementById('query-results');
const queryItems = document.getElementById('query-items');

// Test verileri - Her email için farklı durumlar
const testReviews = {
    'test1@email.com': [
        {
            comment: 'Harika bir hizmet, çok memnunum!',
            rating: 5,
            status: 'pending',
            statusText: 'Onay Bekliyor'
        }
    ],
    'test2@email.com': [
        {
            comment: 'Instagram takipçi hizmeti çok iyi',
            rating: 5,
            status: 'approved',
            statusText: 'Onaylandı'
        }
    ],
    'test3@email.com': [
        {
            comment: 'Çok hızlı teslimat, teşekkürler',
            rating: 4,
            status: 'answered',
            statusText: 'Yanıtlandı'
        }
    ],
    'test4@email.com': [
        {
            comment: 'Kötü bir deneyimdi',
            rating: 1,
            status: 'rejected',
            statusText: 'Reddedildi'
        }
    ]
};

queryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('query-email').value.toLowerCase();
    
    queryItems.innerHTML = '';
    
    if (testReviews[email]) {
        testReviews[email].forEach(review => {
            const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
            
            const itemDiv = document.createElement('div');
            itemDiv.className = `query-item ${review.status}`;
            itemDiv.innerHTML = `
                <div class="query-item-header">
                    <div class="review-stars">${stars}</div>
                    <span class="query-item-status status-${review.status}">${review.statusText}</span>
                </div>
                <p class="query-item-comment">"${review.comment}"</p>
                <small style="color: #999;">E-posta: ${email}</small>
            `;
            
            queryItems.appendChild(itemDiv);
        });
        
        queryResults.style.display = 'block';
    } else {
        queryItems.innerHTML = '<p style="color: #999; text-align: center;">Bu e-posta adresiyle kayıtlı yorum bulunamadı.</p>';
        queryResults.style.display = 'block';
    }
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
