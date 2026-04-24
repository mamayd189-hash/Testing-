// إضافة منتج
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    let icon = document.getElementById("cartIcon");
    if (icon) {
        icon.classList.add("shake");
        setTimeout(() => icon.classList.remove("shake"), 400);
    }
}

// عرض السلة
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cartItems");

    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>السلة فارغة 🛒</p>";
        return;
    }

    cart.forEach(item => {
        container.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>${item.price} دينار</p>
            </div>
        `;
    });
}

// تأكيد الطلب
function confirmOrder(usePoints = false) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let points = parseInt(localStorage.getItem("points")) || 0;

    if (cart.length === 0) {
        alert("السلة فارغة ❌");
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price, 0);

    let discount = 0;

    if (usePoints && points >= 10) {
        discount = applyDiscount(points);
        let usedSets = Math.floor(points / 10);
        points -= usedSets * 10;
    }

    let finalTotal = total - discount;

    let newOrder = {
        items: cart,
        total: total,
        discount: discount,
        finalTotal: finalTotal,
        status: "قيد التحضير",
        time: new Date().toLocaleString()
    };

    orders.unshift(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("lastOrder", JSON.stringify(newOrder));

    if (total >= 50) {
        points += 10;
    }

    localStorage.setItem("points", points);
    localStorage.setItem("cart", JSON.stringify([]));

    alert("تم إرسال الطلب ✅");

    window.location.href = "Order.html";
}

// الخصم
function applyDiscount(points) {
    let sets = Math.floor(points / 10);
    return sets * 5;
}

// عداد السلة
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = document.getElementById("cartCount");

    if (count) {
        count.innerText = cart.length;
    }
}

// الذهاب للسلة
function goToCart() {
    window.location.href = "cart.html";
}

// تشغيل عند فتح الصفحة
window.onload = function () {
    updateCartCount();
};