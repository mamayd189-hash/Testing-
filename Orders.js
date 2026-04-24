function loadOrders() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let points = localStorage.getItem("points") || 0;

    document.getElementById("points").innerText =
        "⭐ نقاطك: " + points;

    let container = document.getElementById("ordersContainer");

    container.innerHTML = "";

    if (orders.length === 0) {
        container.innerHTML = "<p>لا توجد طلبات</p>";
        return;
    }

    orders.forEach((order, index) => {

        let itemsHTML = "";

        order.items.forEach(item => {
            itemsHTML += `
                <li>${item.name} - ${item.price} دينار</li>
            `;
        });

        container.innerHTML += `
            <div style="border:1px solid #ccc; padding:10px; margin:10px;">
                <h3>طلب رقم ${index + 1}</h3>
                <p>⏰ ${order.time}</p>
                <p>💰 المجموع: ${order.total} دينار</p>
                <ul>${itemsHTML}</ul>
            </div>
        `;
    });
}

loadOrders();