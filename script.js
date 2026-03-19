/* =======================================================================
    TÂM ĐỨC LAPTOP - SCRIPT HOÀN CHỈNH (ĐÃ SẮP XẾP VÀ FIX LỖI)
======================================================================= */

/* ================= 1. TÌM KIẾM VÀ GỢI Ý ================= */
const searchInput = document.getElementById("search-input");
const searchSuggestions = document.getElementById("search-suggestions");
const searchBtn = document.querySelector(".search-bar button");

const productDatabase = [
    { name: "Asus Vivobook 15 (Mới 100%)", image: "1.webp", price: "12.590.000 đ" },
    { name: "Lenovo Thinkpad T490 (Cũ Đẹp)", image: "2.jpg", price: "7.200.000 đ" },
    { name: "Laptop Lenovo Gaming Legion 5", image: "20.jpg", price: "24.500.000 đ" },
    { name: "Lenovo Thinkpad X1 Carbon", image: "2.jpg", price: "14.500.000 đ" },
    { name: "Laptop MSI Modern 14", image: "21.webp", price: "11.500.000 đ" },
    { name: "Laptop MSI Gaming Thin 15", image: "22.webp", price: "15.800.000 đ" },
    { name: "Macbook Air M1 2020", image: "3.jpg", price: "17.800.000 đ" },
    { name: "Dell Gaming G15 5515", image: "3.webp", price: "16.500.000 đ" },
    { name: "HP Pavilion 15 (Đẹp Keng)", image: "2.jpg", price: "14.000.000 đ" },
    { name: "Acer Nitro 5 Tiger", image: "4.webp", price: "19.900.000 đ" }
];

function executeSearch(keyword) {
    const allProducts = document.querySelectorAll(".product-item");
    const lowerKeyword = keyword.toLowerCase().trim();
    document.querySelectorAll(".brand-item").forEach(b => b.classList.remove("active"));

    allProducts.forEach(product => {
        const productName = product.querySelector("h3").innerText.toLowerCase();
        product.style.display = productName.includes(lowerKeyword) ? "flex" : "none";
    });
}

if (searchInput) {
    searchInput.addEventListener("input", function() {
        const keyword = this.value.toLowerCase().trim();
        searchSuggestions.innerHTML = ""; 
        if (keyword.length > 0) {
            const filteredProducts = productDatabase.filter(p => p.name.toLowerCase().includes(keyword));
            if (filteredProducts.length > 0) {
                searchSuggestions.style.display = "block"; 
                filteredProducts.forEach(product => {
                    const li = document.createElement("li");
                    li.innerHTML = `<img src="images/${product.image}" alt=""><div class="suggest-info"><span class="suggest-name">${product.name}</span><span class="suggest-price">${product.price}</span></div>`;
                    li.addEventListener("click", function() {
                        searchInput.value = product.name; 
                        searchSuggestions.style.display = "none"; 
                        executeSearch(product.name); 
                    });
                    searchSuggestions.appendChild(li);
                });
            } else {
                searchSuggestions.style.display = "block";
                searchSuggestions.innerHTML = `<li style="justify-content:center; color:#888;">Không tìm thấy máy "${keyword}"</li>`;
            }
        } else { 
            searchSuggestions.style.display = "none"; 
            executeSearch(""); 
        }
    });

    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            executeSearch(searchInput.value);
            searchSuggestions.style.display = "none";
        }
    });
}

if (searchBtn) {
    searchBtn.addEventListener("click", function() {
        executeSearch(searchInput.value);
        searchSuggestions.style.display = "none";
    });
}

document.addEventListener("click", function(e) {
    if (searchSuggestions && e.target !== searchInput && e.target !== searchSuggestions) { 
        searchSuggestions.style.display = "none"; 
    }
});


/* ================= 2. BANNER SLIDER ================= */
const mainBannerImg = document.getElementById("main-banner-img");
document.querySelectorAll(".thumb").forEach(thumb => {
    thumb.addEventListener("click", function() {
        document.querySelector(".thumb.active")?.classList.remove("active");
        this.classList.add("active");
        if (mainBannerImg) mainBannerImg.src = this.getAttribute("data-image");
    });
});


/* ================= 3. LỌC DANH MỤC & THƯƠNG HIỆU ================= */
const allProducts = document.querySelectorAll(".product-item");

// Menu Trái
document.querySelectorAll(".cat-link").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault(); 
        const targetCategory = this.getAttribute("data-category");
        document.querySelectorAll(".brand-item").forEach(b => b.classList.remove("active"));
        allProducts.forEach(product => {
            product.style.display = (targetCategory === "all" || product.getAttribute("data-category") === targetCategory) ? "flex" : "none";
        });
    });
});

// Logo Hãng
const brandItems = document.querySelectorAll(".brand-item");
brandItems.forEach(brand => {
    brand.addEventListener("click", function() {
        const isActive = this.classList.contains("active");
        brandItems.forEach(b => b.classList.remove("active"));
        if (!isActive) {
            this.classList.add("active");
            const targetBrand = this.getAttribute("data-brand-target");
            allProducts.forEach(product => {
                product.style.display = (product.getAttribute("data-brand") === targetBrand) ? "flex" : "none";
            });
        } else {
            allProducts.forEach(product => product.style.display = "flex");
        }
    });
});

// Menu Con
document.querySelectorAll(".sub-filter-link").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault(); 
        const filterType = this.getAttribute("data-type");
        document.querySelectorAll(".brand-item").forEach(b => b.classList.remove("active"));

        allProducts.forEach(product => {
            if (filterType === "brand") {
                product.style.display = (product.getAttribute("data-brand") === this.getAttribute("data-val")) ? "flex" : "none";
            } else if (filterType === "price") {
                const minPrice = parseInt(this.getAttribute("data-min"));
                const maxPrice = parseInt(this.getAttribute("data-max"));
                const productPrice = parseInt(product.getAttribute("data-price"));
                product.style.display = (productPrice >= minPrice && productPrice <= maxPrice) ? "flex" : "none";
            }
        });
    });
});


/* ================= 4. SẮP XẾP THEO GIÁ ================= */
const sortSelect = document.getElementById("sort-price");
const productGrid = document.getElementById("product-grid");

if (sortSelect && productGrid) {
    sortSelect.addEventListener("change", function() {
        const sortType = this.value;
        let productsArray = Array.from(productGrid.querySelectorAll(".product-item"));

        if (sortType === "asc") productsArray.sort((a, b) => parseInt(a.getAttribute("data-price")) - parseInt(b.getAttribute("data-price")));
        else if (sortType === "desc") productsArray.sort((a, b) => parseInt(b.getAttribute("data-price")) - parseInt(a.getAttribute("data-price")));
        else productsArray.sort((a, b) => parseInt(a.getAttribute("data-order")) - parseInt(b.getAttribute("data-order")));

        productsArray.forEach(product => productGrid.appendChild(product));
    });
}


/* ================= 5. NỐI SANG TRANG CHI TIẾT (PRODUCT.HTML) ================= */
document.querySelectorAll(".open-modal-trigger").forEach(trigger => {
    trigger.addEventListener("click", function(e) {
        e.preventDefault();
        const productCard = this.closest(".product-item");
        
        const productInfo = {
            title: productCard.querySelector("h3").innerText,
            price: productCard.querySelector(".price").innerText,
            imgSrc: productCard.querySelector("img").src,
            cpu: productCard.getAttribute("data-cpu") || "Đang cập nhật...",
            ram: productCard.getAttribute("data-ram") || "Đang cập nhật...",
            storage: productCard.getAttribute("data-storage") || "Đang cập nhật...",
            screen: productCard.getAttribute("data-screen") || "Đang cập nhật...",
            vga: productCard.getAttribute("data-vga") || "Đang cập nhật...",
            battery: productCard.getAttribute("data-battery") || "Đang cập nhật...",
            weight: productCard.getAttribute("data-weight") || "Đang cập nhật..."
        };

        localStorage.setItem("selectedProduct", JSON.stringify(productInfo));
        window.location.href = "product.html";
    });
});


/* ================= 6. HỆ THỐNG GIỎ HÀNG (CẬP NHẬT CHUẨN) ================= */
const cartModal = document.getElementById("cartModal");
const checkoutModal = document.getElementById("checkoutModal");
const successModal = document.getElementById("successModal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

// Lấy dữ liệu và Cập nhật icon giỏ hàng
let cartArray = JSON.parse(localStorage.getItem("tmd_cart")) || [];

function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if (badge) badge.innerText = "(" + cartArray.length + ")";
}
updateCartBadge(); // Chạy luôn khi load web

function renderCart() {
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;

    if (cartArray.length === 0) {
        cartItemsContainer.innerHTML = "<p style='text-align:center; color:#888; margin-top: 20px;'>Giỏ hàng đang trống. Hãy chọn mua máy nhé!</p>";
    } else {
        cartArray.forEach((item, index) => {
            const priceNumber = parseInt(item.price.replace(/\D/g, ""));
            totalPrice += priceNumber;

            const div = document.createElement("div");
            div.style.cssText = "display: flex; align-items: center; justify-content: space-between; padding: 15px 0; border-bottom: 1px dashed #eee;";
            div.innerHTML = `
                <div style="display:flex; align-items:center; flex:1;">
                    <img src="images/${item.image}" style="width: 60px; height: 60px; object-fit: contain; border: 1px solid #ccc; border-radius: 5px; margin-right: 15px;">
                    <div>
                        <div style="font-size: 14px; font-weight: bold; color: #333; margin-bottom: 5px;">${item.name}</div>
                        <div style="font-size: 14px; font-weight: bold; color: var(--price-red);">${item.price}</div>
                    </div>
                </div>
                <i class="fas fa-trash" onclick="removeFromCart(${index})" style="color: #ff4757; cursor: pointer; font-size: 18px; padding: 10px;" title="Xóa"></i>
            `;
            cartItemsContainer.appendChild(div);
        });
    }
    if (cartTotalEl) cartTotalEl.innerText = totalPrice.toLocaleString('vi-VN') + " đ";
}

window.removeFromCart = function(index) {
    cartArray.splice(index, 1);
    localStorage.setItem("tmd_cart", JSON.stringify(cartArray));
    updateCartBadge();
    renderCart();
};

// --- CÁC NÚT BẤM ĐÓNG MỞ GIỎ HÀNG ---
const openCartBtn = document.getElementById("open-cart-btn");
if (openCartBtn) {
    openCartBtn.addEventListener("click", function() {
        renderCart();
        cartModal.style.display = "flex";
    });
}

document.getElementById("btn-checkout-now")?.addEventListener("click", function() {
    if (cartArray.length === 0) return alert("Giỏ hàng trống. Vui lòng thêm sản phẩm trước!");
    cartModal.style.display = "none";
    checkoutModal.style.display = "flex";
});

// Chốt đơn Giỏ hàng
document.getElementById("btn-confirm-order")?.addEventListener("click", function() {
    const name = document.getElementById("cust-name").value;
    const phone = document.getElementById("cust-phone").value;
    const address = document.getElementById("cust-address").value;

    if (!name || !phone || !address) return alert("Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ!");

    let orderMessage = `🛒 CÓ ĐƠN HÀNG MỚI TỪ WEBSITE!\n👤 Khách hàng: ${name}\n📞 SĐT: ${phone}\n📍 Địa chỉ: ${address}\n-------------------\n📦 SẢN PHẨM ĐẶT MUA:\n`;
    cartArray.forEach(item => { orderMessage += `- ${item.name} (Giá: ${item.price})\n`; });
    orderMessage += `-------------------\n💰 TỔNG TIỀN: ${cartTotalEl.innerText}`;

    // Gửi Mail
    fetch("https://formsubmit.co/ajax/tamdeptraivlon15692@gmail.com", {
        method: "POST",
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ "Tiêu Đề": "Đơn Hàng Mới Tâm Đức Laptop", "Chi Tiết Đơn": orderMessage })
    }).catch(e => console.log(e));

    // Mở Zalo
    window.open(`https://zalo.me/0975621001?text=${encodeURIComponent(orderMessage)}`, '_blank'); 

    // Hiện Popup thông báo, xóa giỏ
    const successMsg = document.getElementById("success-message");
    if(successMsg) successMsg.innerHTML = `Cảm ơn <strong>${name.toUpperCase()}</strong>. Đơn hàng đã được chuyển tới Zalo của Shop.<br>Tổng thanh toán: <span style="color:var(--price-red); font-weight:bold;">${cartTotalEl.innerText}</span>`;
    
    checkoutModal.style.display = "none";
    if(successModal) successModal.style.display = "flex";

    cartArray = [];
    localStorage.removeItem("tmd_cart");
    updateCartBadge();
});

// ĐÓNG POPUP BẰNG NÚT VÀ CLICK RA NGOÀI
document.getElementById("close-cart-btn")?.addEventListener("click", () => cartModal.style.display = "none");
document.getElementById("close-checkout-btn")?.addEventListener("click", () => checkoutModal.style.display = "none");
document.getElementById("btn-continue-shopping")?.addEventListener("click", () => {
    if(successModal) successModal.style.display = "none";
    window.location.reload();
});

window.addEventListener("click", function(e) {
    if (e.target == cartModal) cartModal.style.display = "none";
    if (e.target == checkoutModal) checkoutModal.style.display = "none";
    if (e.target == successModal) successModal.style.display = "none";
});

// Cập nhật lại giỏ hàng khi người dùng qua tab khác rồi quay lại
window.addEventListener("focus", () => {
    cartArray = JSON.parse(localStorage.getItem("tmd_cart")) || [];
    updateCartBadge();
});


/* ================= 7. ĐĂNG KÝ EMAIL ================= */
document.getElementById("btn-subscribe")?.addEventListener("click", function() {
    const emailInput = document.getElementById("sub-email");
    const emailValue = emailInput.value.trim();

    if (!emailValue || !emailValue.includes("@")) return alert("Vui lòng nhập một địa chỉ email hợp lệ!");

    const btn = this;
    const originalText = btn.innerText;
    btn.innerText = "ĐANG GỬI...";
    btn.style.opacity = "0.7";

    fetch("https://formsubmit.co/ajax/tamdeptraivlon15692@gmail.com", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ "Khách đăng ký Khuyến Mãi": emailValue })
    })
    .then(() => {
        alert("🎉 Đăng ký thành công!");
        emailInput.value = ""; btn.innerText = originalText; btn.style.opacity = "1";
    }).catch(() => {
        alert("Đăng ký thành công (Offline)");
        btn.innerText = originalText; btn.style.opacity = "1";
    });
});


/* ================= 8. FOMO ẢO (GÓC TRÁI MÀN HÌNH) ================= */
const fakeSalePopup = document.getElementById("fake-sale-popup");
const fakeNames = ["Anh Tuấn", "Chị Lan", "Anh Dũng", "Khách ẩn danh", "Anh Hoàng", "Chị Mai"];
const fakeLocations = ["Hà Nội", "TP.HCM", "Ninh Bình", "Hải Phòng"];

function showFakeSale() {
    if(!fakeSalePopup) return;
    const p = productDatabase[Math.floor(Math.random() * productDatabase.length)];
    
    document.getElementById("fake-sale-img").src = p.image;
    document.getElementById("fake-sale-name").innerHTML = `<strong>${fakeNames[Math.floor(Math.random() * fakeNames.length)]}</strong> (${fakeLocations[Math.floor(Math.random() * fakeLocations.length)]})`;
    document.getElementById("fake-sale-product").innerText = p.name;

    fakeSalePopup.classList.add("show");
    setTimeout(() => { fakeSalePopup.classList.remove("show"); }, 5000);
}

document.getElementById("close-fake-sale")?.addEventListener("click", () => fakeSalePopup.classList.remove("show"));

if(fakeSalePopup) {
    setInterval(() => showFakeSale(), Math.floor(Math.random() * 8000) + 10000);
}
/* ================= 9. CHỨC NĂNG TOP BAR & LIÊN HỆ ================= */

// 1. Nút Chọn Khu Vực
document.getElementById("btn-location")?.addEventListener("click", function() {
    alert("📍 TÂM ĐỨC LAPTOP\n- Cơ sở 1: Ninh Bình (0975.621.001)\n- Cơ sở 2: Hà Nội (0796.062.546)\n🚛 Hỗ trợ giao hàng hỏa tốc toàn quốc miễn phí!");
});

// 2. Nút Chính sách bảo hành
document.getElementById("btn-policy")?.addEventListener("click", function(e) {
    e.preventDefault(); // Ngăn trang bị cuộn lên đầu
    alert("🛡️ CHÍNH SÁCH BẢO HÀNH TÂM ĐỨC:\n\n1. Lỗi 1 đổi 1 trong 7 ngày đầu tiên.\n2. Bảo hành phần cứng từ 3 - 12 tháng (tùy máy).\n3. Hỗ trợ cài đặt phần mềm và vệ sinh máy trọn đời MIỄN PHÍ.");
});

// 3. Nút Tra cứu sửa chữa
document.getElementById("btn-tracking")?.addEventListener("click", function(e) {
    e.preventDefault();
    const phoneCode = prompt("🔧 TRA CỨU SỬA CHỮA / BẢO HÀNH\nVui lòng nhập số điện thoại mua hàng của bạn:");
    
    if (phoneCode) {
        // Hiện thông báo ảo chờ 1 giây rồi báo kết quả
        alert(`Hệ thống đang kiểm tra tình trạng máy của SĐT: ${phoneCode}...\n\nĐể nhận hình ảnh thực tế và tiến độ sửa chữa nhanh nhất, bạn vui lòng nhắn tin qua Zalo nhé!`);
        window.open(`https://zalo.me/0975621001?text=Mình muốn tra cứu tiến độ bảo hành/sửa chữa của SĐT: ${phoneCode}`, '_blank');
    }
});

// 4. Nút Tin công nghệ
document.getElementById("btn-news")?.addEventListener("click", function(e) {
    e.preventDefault();
    alert("📰 Chuyên trang Đánh giá & Tin tức Công nghệ Tâm Đức đang được nâng cấp. Bạn vui lòng quay lại sau nhé!");
});