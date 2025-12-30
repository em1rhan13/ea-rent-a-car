/* --- SAYFA GEÇİŞ SİMÜLASYONU --- */

document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('page-loader');

    // 1. Sayfa Yüklendiğinde (GİRİŞ)
    // Biraz bekleyip loader'ı kaldırıyoruz (Yumuşak giriş)
    setTimeout(() => {
        if (loader) loader.classList.add('hidden');
    }, 500); // 0.5 saniye bekle

    // 2. Linklere Tıklandığında (ÇIKIŞ)
    // Sayfadaki tüm linkleri yakala
    const links = document.querySelectorAll('a');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            const target = this.getAttribute('target');

            // Eğer link boşsa, hash (#) ise veya yeni sekme (_blank) ise animasyon yapma
            if (!href || href.startsWith('#') || target === '_blank' || href.includes('javascript:')) {
                return;
            }

            // Normal bir sayfaya gidiyorsa durdur ve animasyonu başlat
            e.preventDefault();

            if (loader) loader.classList.remove('hidden'); // Ekranı karart

            setTimeout(() => {
                window.location.href = href; // 0.5sn sonra git
            }, 500);
        });
    });
});

// 3. Manuel JS Yönlendirmeleri İçin Fonksiyon
// onclick="window.location.href='...'" kullanan yerlerde bunu kullanacağız
window.transitionTo = function (url) {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.remove('hidden');

    setTimeout(() => {
        window.location.href = url;
    }, 500);
}

document.addEventListener('DOMContentLoaded', () => {

    // --- CART SIDEBAR İŞLEMLERİ ---
    const cartIcon = document.getElementById('cart-icon');
    const closeCartBtn = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');
    const body = document.body;

    // Sepeti Aç
    function openCart() {
        body.classList.add('cart-active');
    }

    // Sepeti Kapat
    function closeCart() {
        body.classList.remove('cart-active');
    }

    // Event Listener'lar
    cartIcon.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // ESC tuşuna basınca kapat
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
        }
    });

    // --- ACCORDION (SSS) ---
    const questions = document.querySelectorAll('.faq-question');

    questions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const toggle = question.querySelector('.faq-toggle');

            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                toggle.innerText = '+';
            } else {
                // Diğer açık olanları kapat (Lüks hissi için tek tek açılmalı)
                document.querySelectorAll('.faq-answer').forEach(item => item.style.maxHeight = null);
                document.querySelectorAll('.faq-toggle').forEach(item => item.innerText = '+');

                answer.style.maxHeight = answer.scrollHeight + "px";
                toggle.innerText = '-';
            }
        });
    });

    // --- MARKA YÖNLENDİRME ---
    window.goToBrand = function (brandName) {
        console.log(brandName + " sayfasına gidiliyor...");
        // İleride buraya: window.location.href = brandName + '.html'; gelecek.
    }

    // Global fonksiyonu window nesnesine atadık (onclick html içinde çalıştığı için)
    window.closeCart = closeCart;
});

// --- VERİTABANI (ARAÇ LİSTESİ) ---
const carDatabase = {
    mercedes: [
        { id: 'm1', name: 'Mercedes-Maybach S-Class', price: 45000, oldPrice: 52000, img: 'https://images.unsplash.com/photo-1706117759117-11c1ac198190?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', specs: ['V12 Motor', '621 HP', 'Benzin'] },
        { id: 'm2', name: 'Mercedes-AMG G 63', price: 42000, oldPrice: 48000, img: 'https://images.unsplash.com/photo-1709072244556-acb7e36c0770?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', specs: ['V8 Biturbo', '577 HP', 'Benzin'] },
        { id: 'm3', name: 'Mercedes-AMG GT Black Series', price: 55000, oldPrice: null, img: 'https://images.unsplash.com/photo-1733724445218-2a32c82d904c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', specs: ['V8 Motor', '720 HP', 'Benzin'] },
        { id: 'm4', name: 'Mercedes-Benz EQS 580', price: 35000, oldPrice: 39000, img: 'https://media.ed.edmunds-media.com/mercedes-benz/eqs/2025/oem/2025_mercedes-benz_eqs_sedan_eqs-580-4matic_fq_oem_1_1600.jpg', specs: ['Elektrik', '516 HP', '500km Menzil'] },
        { id: 'm5', name: 'Mercedes-Benz SL Roadster', price: 38000, oldPrice: null, img: 'https://vehicle-images.dealerinspire.com/664b-110010398/W1KVK5AB7SF023889/ca0ff9b81f2753799aa5c87586c36997.jpg', specs: ['Cabrio', '469 HP', 'Benzin'] },
        { id: 'm6', name: 'Mercedes-Benz E-Class Coupe', price: 25000, oldPrice: 28000, img: 'https://www.mbusa.com/content/dam/mb-nafta/us/myco/my23/e/coupe/class-page/series/2023-E-COUPE-CH-1-1-DR.jpg', specs: ['Coupe', '362 HP', 'Dizel'] }
    ],
    bmw: [
        { id: 'b1', name: 'BMW 7 Series (740i)', price: 40000, oldPrice: 45000, img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1000&auto=format&fit=crop', specs: ['I6 Turbo', '375 HP', 'Benzin'] },
        { id: 'b2', name: 'BMW M8 Competition Gran Coupé', price: 48000, oldPrice: 55000, img: 'https://ioto.tmgrup.com.tr/posts/2019/10/09/N2Jb8O9zqbKdr82ByYsndtZuMD9adzV0my3tGQYt.jpg', specs: ['V8 TwinTurbo', '617 HP', 'Benzin'] },
        { id: 'b3', name: 'BMW X7 xDrive40i', price: 38000, oldPrice: 42000, img: 'https://bmw.scene7.com/is/image/BMW/x7-xdrive40i-m-sport-teaser?wid=1185&hei=533', specs: ['SUV', '375 HP', 'Benzin'] },
        { id: 'b4', name: 'BMW i7', price: 41000, oldPrice: null, img: 'https://imgcdn.oto.com.sg/large/gallery/exterior/9/341/bmw-i7-front-angle-low-view-608017.jpg', specs: ['Tam Elektrik', '536 HP', '600km Menzil'] },
        { id: 'b5', name: 'BMW M4 Competition', price: 32000, oldPrice: 35000, img: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=1000&auto=format&fit=crop', specs: ['Coupe', '503 HP', 'Benzin'] },
        { id: 'b6', name: 'BMW Z4 Roadster', price: 28000, oldPrice: null, img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1000&auto=format&fit=crop', specs: ['Cabrio', '382 HP', 'Benzin'] }
    ],
    audi: [
        { id: 'a1', name: 'Audi RS 7 Sportback', price: 42000, oldPrice: 46000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/2020_Audi_RS7_Sportback_TFSi_MHEV_Quattro_4.0_Front.jpg/1280px-2020_Audi_RS7_Sportback_TFSi_MHEV_Quattro_4.0_Front.jpg', specs: ['V8 Biturbo', '600 HP', 'Benzin'] },
        { id: 'a2', name: 'Audi R8 V10 Performance', price: 60000, oldPrice: null, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/2020_Audi_R8_Spyder_V10_Performance_Quattro_5.2_Front.jpg/1280px-2020_Audi_R8_Spyder_V10_Performance_Quattro_5.2_Front.jpg', specs: ['V10', '620 HP', 'Benzin'] },
        { id: 'a3', name: 'Audi e-tron GT RS', price: 45000, oldPrice: 50000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Audi_RS_e-tron_GT_IMG_4566.jpg/1280px-Audi_RS_e-tron_GT_IMG_4566.jpg', specs: ['Elektrik', '646 HP', '480km'] },
        { id: 'a4', name: 'Audi Q8', price: 36000, oldPrice: 40000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Audi_Q8_IMG_2209.jpg/1280px-Audi_Q8_IMG_2209.jpg', specs: ['SUV', '340 HP', 'Dizel'] },
        { id: 'a5', name: 'Audi A8 L', price: 38000, oldPrice: 42000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Audi_A8_L_55_TFSI_quattro_%28D5%29_%E2%80%93_Frontansicht%2C_22._April_2018%2C_D%C3%BCsseldorf.jpg/1280px-Audi_A8_L_55_TFSI_quattro_%28D5%29_%E2%80%93_Frontansicht%2C_22._April_2018%2C_D%C3%BCsseldorf.jpg', specs: ['Long', '340 HP', 'Benzin'] },
        { id: 'a6', name: 'Audi RS 6 Avant', price: 44000, oldPrice: 49000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Audi_RS6_Avant_C8_IMG_2814.jpg/1280px-Audi_RS6_Avant_C8_IMG_2814.jpg', specs: ['Station Wagon', '600 HP', 'Benzin'] }
    ],
    porsche: [
        { id: 'p1', name: 'Porsche 911 Turbo S', price: 65000, oldPrice: null, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Porsche_992_Turbo_S_IMG_3661.jpg/1280px-Porsche_992_Turbo_S_IMG_3661.jpg', specs: ['Boxer 6', '650 HP', 'Benzin'] },
        { id: 'p2', name: 'Porsche Taycan Turbo S', price: 50000, oldPrice: 58000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Porsche_Taycan_Turbo_S_IMG_3593.jpg/1280px-Porsche_Taycan_Turbo_S_IMG_3593.jpg', specs: ['Elektrik', '761 HP', '450km'] },
        { id: 'p3', name: 'Porsche Panamera', price: 45000, oldPrice: 49000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Porsche_Panamera_4_E-Hybrid_%28971_II%29_IMG_4078.jpg/1280px-Porsche_Panamera_4_E-Hybrid_%28971_II%29_IMG_4078.jpg', specs: ['Hybrid', '462 HP', 'Benzin'] },
        { id: 'p4', name: 'Porsche Cayenne Coupe', price: 40000, oldPrice: 44000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Porsche_Cayenne_Coupe_IMG_2206.jpg/1280px-Porsche_Cayenne_Coupe_IMG_2206.jpg', specs: ['SUV', '340 HP', 'Benzin'] },
        { id: 'p5', name: 'Porsche 718 Cayman GT4', price: 38000, oldPrice: null, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Porsche_718_Cayman_GT4_IMG_3177.jpg/1280px-Porsche_718_Cayman_GT4_IMG_3177.jpg', specs: ['Spor', '420 HP', 'Benzin'] },
        { id: 'p6', name: 'Porsche Macan GTS', price: 32000, oldPrice: 35000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Porsche_Macan_GTS_%28Facelift%29_IMG_3598.jpg/1280px-Porsche_Macan_GTS_%28Facelift%29_IMG_3598.jpg', specs: ['SUV', '380 HP', 'Benzin'] }
    ],
    rangerover: [
        { id: 'r1', name: 'New Range Rover', price: 55000, oldPrice: 60000, img: 'https://media.gq-magazine.co.uk/photos/624da5ae4a9bdf1944623ae2/master/w_1600%2Cc_limit/0604_RR_08.jpg', specs: ['L460', '530 HP', 'Benzin'] },
        { id: 'r2', name: 'Range Rover Sport', price: 48000, oldPrice: 52000, img: 'https://media.cdn-jaguarlandrover.com/api/v2/images/105958/w/1600/h/900.jpg', specs: ['SUV', '400 HP', 'Dizel'] },
        { id: 'r3', name: 'Range Rover Velar', price: 35000, oldPrice: 38000, img: 'https://cdn.motor1.com/images/mgl/K6Qeb/s1/range-rover-velar-svautobiography-dynamic-edition.webp', specs: ['SUV', '300 HP', 'Dizel'] },
        { id: 'r4', name: 'Land Rover Defender 110', price: 40000, oldPrice: null, img: 'https://media.cdn-jaguarlandrover.com/api/v2/images/113881/w/1600.jpg', specs: ['4x4', '240 HP', 'Dizel'] },
        { id: 'r5', name: 'Range Rover Evoque', price: 28000, oldPrice: 32000, img: 'https://www.topgear.com/sites/default/files/2023/11/RR_EVQ_24MY_DYNAMIC_HSE_210623_03.jpg', specs: ['SUV', '180 HP', 'Dizel'] },
        { id: 'r6', name: 'Land Rover Discovery', price: 32000, oldPrice: null, img: 'https://media.cdn-jaguarlandrover.com/api/v2/images/113013/w/1600.jpg', specs: ['7 Koltuk', '300 HP', 'Dizel'] }
    ],
    tesla: [
        { id: 't1', name: 'Tesla Model S Plaid', price: 45000, oldPrice: null, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/2022_Tesla_Model_S_Plaid.jpg/1280px-2022_Tesla_Model_S_Plaid.jpg', specs: ['Elektrik', '1020 HP', '2sn 0-100'] },
        { id: 't2', name: 'Tesla Model X Plaid', price: 48000, oldPrice: 55000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Tesla_Model_X_%28Refresh%29_IMG_4975.jpg/1280px-Tesla_Model_X_%28Refresh%29_IMG_4975.jpg', specs: ['Elektrik', '1020 HP', 'Falcon Wing'] },
        { id: 't3', name: 'Tesla Model 3 Performance', price: 28000, oldPrice: 32000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/2019_Tesla_Model_3_Performance_AWD_Front.jpg/1280px-2019_Tesla_Model_3_Performance_AWD_Front.jpg', specs: ['Elektrik', '450 HP', '530km'] },
        { id: 't4', name: 'Tesla Model Y Performance', price: 30000, oldPrice: 34000, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Tesla_Model_Y_IMG_5360.jpg/1280px-Tesla_Model_Y_IMG_5360.jpg', specs: ['Elektrik', '450 HP', 'SUV'] },
        { id: 't5', name: 'Tesla Cybertruck', price: 55000, oldPrice: null, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Tesla_Cybertruck_Franz_von_Holzhausen_MUD_2024_%28cropped%29.jpg/1280px-Tesla_Cybertruck_Franz_von_Holzhausen_MUD_2024_%28cropped%29.jpg', specs: ['Elektrik', 'Zırhlı', 'Cyberbeast'] },
        { id: 't6', name: 'Tesla Roadster', price: 80000, oldPrice: null, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Tesla_Roadster_2020.jpg/1280px-Tesla_Roadster_2020.jpg', specs: ['Konsept', 'SpaceX Pkg', '400km/h'] }
    ]
};

// Global Değişkenler
let cart = JSON.parse(localStorage.getItem('eaCart')) || []; // Sepeti hafızadan çek

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI(); // Sayfa yüklendiğinde sepeti güncelle

    // --- SAYFA TESPİTİ ---
    const urlParams = new URLSearchParams(window.location.search);
    const currentBrand = urlParams.get('brand'); // URL'den ?brand=mercedes kısmını alır

    // Eğer listing.html sayfasındaysak ve bir marka seçilmişse
    if (window.location.pathname.includes('listing.html') && currentBrand) {
        loadProducts(currentBrand);
    }

    // --- SEPET EVENTLERİ ---
    const cartIcon = document.getElementById('cart-icon');
    const closeCartBtn = document.getElementById('close-cart');
    const cartOverlay = document.getElementById('cart-overlay');

    if (cartIcon) cartIcon.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
});

// --- FONKSİYONLAR ---

// 1. Marka Sayfasına Git (index.html'de çalışır)
//A ETİKETİ İLE ÇÖZÜLDÜ

// 2. Ürünleri Listele (listing.html'de çalışır)
function loadProducts(brand) {
    const container = document.getElementById('products-container');
    const title = document.getElementById('brand-title');
    const products = carDatabase[brand];

    if (!products) {
        container.innerHTML = '<p style="text-align:center; color:#fff;">Bu marka için henüz araç bulunamadı.</p>';
        return;
    }

    // Başlığı Güncelle
    title.innerText = brand.charAt(0).toUpperCase() + brand.slice(1) + ' Koleksiyonu';

    // HTML Oluştur
    /* script.js dosyasında loadProducts fonksiyonunun içindeki HTML şablonu: */

    container.innerHTML = products.map(car => `
    <div class="product-card">
        <div class="product-img-box">
            <img src="${car.img}" alt="${car.name}">
        </div>
        <div class="product-info">
            <h3>${car.name}</h3>
            <div class="specs">
                ${car.specs.map(spec => `<span>${spec}</span>`).join(' • ')}
            </div>
            
            <div class="price-box">
                <span class="old-price">${car.oldPrice ? car.oldPrice.toLocaleString() + ' ₺' : '&nbsp;'}</span>
                
                <span class="current-price">${car.price.toLocaleString()} ₺ <small>/ Gün</small></span>
            </div>
            
            <button class="btn-gold-full" onclick="addToCart('${brand}', '${car.id}')">
                Sepete Ekle
            </button>
        </div>
    </div>
`).join('');
}

// 3. Sepete Ekle
window.addToCart = function (brand, productId) {
    const product = carDatabase[brand].find(p => p.id === productId);

    // Ürün zaten sepette mi?
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        alert("Bu araç zaten sepetinizde ekli. Gün sayısını sepetten artırabilirsiniz.");
    } else {
        cart.push({ ...product, quantity: 1 }); // Adet (gün) 1 olarak ekle
        saveCart();
        updateCartUI();
        openCart(); // Sepeti otomatik aç
    }
}

// 4. Sepetten Çıkar
window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

/* --- GELİŞMİŞ SEPET YÖNETİMİ --- */

// Sepetteki Gün Sayısını Değiştirme
window.changeQuantity = function (productId, delta) {
    // Ürünü bul
    const item = cart.find(i => i.id === productId);

    if (item) {
        item.quantity += delta;

        // Gün sayısı 1'den az olamaz
        if (item.quantity < 1) {
            item.quantity = 1;
        }

        saveCart();     // Hafızaya kaydet
        updateCartUI(); // Ekranı güncelle
    }
}

// --- SEPET GÖRÜNÜMÜ GÜNCELLEME (REVIZE - LÜKS) ---
function updateCartUI() {
    const cartBody = document.querySelector('.cart-body');
    const cartCount = document.querySelector('.cart-count');
    const totalElem = document.querySelector('.cart-total-price');

    if (cartCount) cartCount.innerText = cart.length;

    // Sepet Boşsa
    if (cart.length === 0) {
        if (cartBody) {
            cartBody.innerHTML = `
                <div class="empty-cart-msg">
                    <i class="fa-solid fa-basket-shopping"></i>
                    <p>Sepetiniz henüz boş.</p>
                    <button class="btn-gold-sm" onclick="closeCart()">Araçları İncele</button>
                </div>`;
            cartBody.style.justifyContent = "center";
        }
        if (totalElem) totalElem.innerText = "0.00 ₺";
        return;
    }

    // Sepet Doluysa
    if (cartBody) {
        cartBody.style.justifyContent = "flex-start";
        let totalPrice = 0;

        cartBody.innerHTML = cart.map(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;

            return `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        
                        <div class="cart-controls">
                            <button class="qty-btn" onclick="changeQuantity('${item.id}', -1)">
                                <i class="fa-solid fa-minus"></i>
                            </button>
                            <span class="qty-text">${item.quantity}<small>GÜN</small></span>
                            <button class="qty-btn" onclick="changeQuantity('${item.id}', 1)">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>

                        <p style="margin-top:8px; font-size:0.8rem; color:#666;">
                            Günlük: <span style="color:#aaa;">${item.price.toLocaleString()} ₺</span>
                        </p>
                    </div>
                    
                    <div style="display:flex; flex-direction:column; align-items:flex-end; gap:5px;">
                        <span style="color:var(--gold); font-size:1.1rem; font-family:'Playfair Display',serif;">
                            ${itemTotal.toLocaleString()} ₺
                        </span>
                        <div class="cart-item-remove" onclick="removeFromCart('${item.id}')" style="font-size:0.9rem; opacity:0.7;">
                            Sil
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (totalElem) totalElem.innerText = totalPrice.toLocaleString() + " ₺";
    }
}

// 6. LocalStorage Kaydet
function saveCart() {
    localStorage.setItem('eaCart', JSON.stringify(cart));
}

// 7. UI Yardımcıları
function openCart() { document.body.classList.add('cart-active'); }
function closeCart() { document.body.classList.remove('cart-active'); }

/* --- ÜYELİK SİSTEMİ SİMÜLASYONU --- */

// Elemanları Seç
const loginOverlay = document.getElementById('login-overlay');
const userBtn = document.getElementById('user-btn'); // Navbar'daki ikon
const closeLogin = document.getElementById('close-login');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// 1. Modalı Aç/Kapa
if (userBtn) {
    userBtn.addEventListener('click', () => {
        // Eğer kullanıcı zaten giriş yapmışsa çıkış yapsın mı? (Opsiyonel)
        const currentUser = localStorage.getItem('eaUser');
        if (currentUser) {
            if (confirm(currentUser + ", çıkış yapmak istiyor musunuz?")) {
                logout();
            }
        } else {
            loginOverlay.classList.add('active');
        }
    });
}

if (closeLogin) {
    closeLogin.addEventListener('click', () => {
        loginOverlay.classList.remove('active');
    });
}

// Dışarı tıklayınca kapat
if (loginOverlay) {
    loginOverlay.addEventListener('click', (e) => {
        if (e.target === loginOverlay) loginOverlay.classList.remove('active');
    });
}

// 2. Sekme Değiştirme (Global Fonksiyon)
window.switchTab = function (tabName) {
    const btns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.auth-form');

    btns.forEach(btn => btn.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));

    if (tabName === 'login') {
        btns[0].classList.add('active');
        document.getElementById('login-form').classList.add('active');
    } else {
        btns[1].classList.add('active');
        document.getElementById('register-form').classList.add('active');
    }
}

// 3. Kayıt Ol Simülasyonu
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;

        // İsmi Kaydet
        localStorage.setItem('eaUser', name);

        // UI Güncelle
        checkLoginStatus();
        loginOverlay.classList.remove('active');
        alert("Aramıza hoş geldiniz, " + name + "!");
    });
}

// 4. Giriş Yap Simülasyonu
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simülasyon olduğu için şifre kontrolü yapmıyoruz, direkt "Müşteri" olarak alıyoruz.
        // Eğer daha önce kayıt olduysa o ismi kullanır, yoksa varsayılan.
        let name = localStorage.getItem('eaUser') || "Değerli Üye";

        localStorage.setItem('eaUser', name);
        checkLoginStatus();
        loginOverlay.classList.remove('active');
    });
}

// 5. Giriş Durumunu Kontrol Et (DÜZELTİLMİŞ VERSİYON)
function checkLoginStatus() {
    const currentUser = localStorage.getItem('eaUser');
    const userBtn = document.getElementById('user-btn');

    // Eğer kullanıcı giriş yapmışsa ve buton sayfada varsa
    if (currentUser && userBtn) {

        // HATANIN ÇÖZÜMÜ:
        // innerHTML ile tüm kutuyu silmek yerine, sadece 'userBtn' elementini yenisiyle değiştiriyoruz.
        // replaceWith metodu, yanındaki sepet ikonuna dokunmadan sadece bu elemanı değiştirir.

        const newBtn = document.createElement('div');
        newBtn.className = 'user-logged-in';
        newBtn.id = 'user-btn'; // ID'yi koruyoruz ki CSS ve JS çalışsın
        newBtn.innerHTML = `
            <i class="fa-solid fa-user-check"></i>
            <span style="margin-left: 5px; font-weight: 500;">${currentUser}</span>
        `;

        // Eski ikonu yenisiyle değiştir
        userBtn.replaceWith(newBtn);

        // Element değiştiği için tıklama özelliğini yeni elemente tekrar veriyoruz
        newBtn.addEventListener('click', () => {
            if (confirm(currentUser + ", çıkış yapmak istiyor musunuz?")) {
                logout();
            }
        });
    }
}

// 6. Çıkış Yap
function logout() {
    localStorage.removeItem('eaUser');
    location.reload(); // Sayfayı yenile ki Navbar eski haline dönsün
}

// Sayfa açıldığında kontrol et
document.addEventListener('DOMContentLoaded', checkLoginStatus);

/* --- MOBİL MENÜ KONTROLÜ --- */

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenuBtn = document.getElementById('close-menu');

// Menüyü Aç
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });
}

// Menüyü Kapat (X butonu ile)
if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', () => {
        closeMobileMenu();
    });
}

// Global Kapatma Fonksiyonu (Linklere tıklayınca da kapansın diye)
window.closeMobileMenu = function () {
    if (mobileMenu) {
        mobileMenu.classList.remove('active');
    }
}

/* --- BOŞ SEPET KONTROLÜ VE UYARI SİSTEMİ --- */

// 1. Uyarı Kutusunu HTML'e Otomatik Ekle (Dynamic Injection)
document.addEventListener('DOMContentLoaded', () => {
    const warningHTML = `
        <div class="warning-overlay" id="warning-overlay">
            <div class="warning-box">
                <div class="warning-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <h3>Sepetiniz Boş</h3>
                <p>Ödeme işlemine geçmeden önce lütfen filomuzdan bir araç seçiniz.</p>
                <button class="btn-gold" onclick="closeWarning()">Tamam, Anlaşıldı</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', warningHTML);
});

// 2. Uyarıyı Kapatma Fonksiyonu
window.closeWarning = function () {
    const overlay = document.getElementById('warning-overlay');
    if (overlay) overlay.classList.remove('active');
}

// 3. Ödeme Kontrol Fonksiyonu (Eski butonun yerini alacak)
window.checkCartAndGo = function () {
    // Global 'cart' değişkenini kontrol et
    if (cart.length === 0) {
        // Sepet boşsa uyarıyı aç
        const overlay = document.getElementById('warning-overlay');
        if (overlay) overlay.classList.add('active');

        // Eğer sepet sidebar açıksa, uyarı daha net görünsün diye onu kapatabiliriz (Opsiyonel)
        // closeCart(); 
    } else {
        // Sepet doluysa ödeme sayfasına git (Efektli geçiş)
        transitionTo('checkout.html');
    }
}

/* --- İLETİŞİM FORMU SİMÜLASYONU --- */

window.sendContactForm = function () {
    // 1. Değerleri Al
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const msg = document.getElementById('contact-msg').value;
    const btn = document.getElementById('contact-btn');

    // 2. Boş Alan Kontrolü (Validasyon)
    if (name === "" || email === "" || msg === "") {
        // Sepet için yaptığımız şık uyarıyı burada da kullanalım
        // Ancak metni dinamik değiştirelim (Geçici olarak)
        const warningTitle = document.querySelector('.warning-box h3');
        const warningText = document.querySelector('.warning-box p');
        const originalTitle = warningTitle.innerText;
        const originalText = warningText.innerText;

        warningTitle.innerText = "Eksik Bilgi";
        warningText.innerText = "Lütfen tüm alanları doldurunuz.";

        const overlay = document.getElementById('warning-overlay');
        if (overlay) overlay.classList.add('active');

        // Uyarı kapanınca metinleri eski haline (Sepet uyarısına) döndür
        // Bu işlem basitlik adına setTimeout ile yapılabilir veya closeWarning içine logic eklenebilir.
        // Şimdilik kullanıcı fark etmeyeceği için böyle kalabilir veya manuel düzeltebiliriz.
        return;
    }

    // 3. Gönderiliyor Efekti
    const originalBtnText = btn.innerText;
    btn.innerText = "Gönderiliyor...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    // 4. Simülasyon (2 Saniye Bekle)
    setTimeout(() => {
        // Başarı Popup'ını Aç
        document.getElementById('contact-success-popup').classList.add('active');

        // Formu Temizle
        document.getElementById('contact-name').value = "";
        document.getElementById('contact-email').value = "";
        document.getElementById('contact-msg').value = "";

        // Butonu Eski Haline Getir
        btn.innerText = originalBtnText;
        btn.style.opacity = "1";
        btn.disabled = false;

    }, 2000);
}

// Popup Kapatma Fonksiyonu
window.closeContactPopup = function () {
    document.getElementById('contact-success-popup').classList.remove('active');
}

/* --- SCROLL TO TOP FONKSİYONU --- */
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        if (scrollTopBtn) scrollTopBtn.classList.add('active');
    } else {
        if (scrollTopBtn) scrollTopBtn.classList.remove('active');
    }
});

window.scrollToTop = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}