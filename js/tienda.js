async function loadProducts() {
    try {
        const res = await fetch("http://localhost:3000/products");
        const products = await res.json();
        renderProducts(products);
    } catch (error) {
        console.log("Error cargando productos:", error);
    }
}

function renderProducts(products) {
    const container = document.createElement("div");
    container.className = "row g-4";

    products.forEach((p) => {
        const card = document.createElement("div");
        card.className = "col-md-4";

        card.innerHTML = `
            <div class="card shadow-sm">
                <img src="${p.image}" class="card-img-top" alt="${p.name}">
                <div class="card-body text-center">
                    <h5>${p.name}</h5>
                    <p class="text-success fw-bold">$${p.price}</p>
                    <button class="btn btn-dark" onclick='addToCart({ 
                        id: "${p.id}", 
                        name: "${p.name}", 
                        price: ${p.price}, 
                        image: "${p.image}"
                    })'>Agregar</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    document.querySelector("main").appendChild(container);
}

function showCart() {
    const cartContainer = document.getElementById("cart-container");
    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("cart-total-price");

    if (cart.length === 0) {
        cartContainer.style.display = "block";
        cartItems.innerHTML = "<p>El carrito está vacío.</p>";
        totalPrice.textContent = "$0";
        return;
    }

    cartContainer.style.display = "block";
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <img src="${item.image}">
            <div>
                <strong>${item.name}</strong><br>
                <span>$${item.price}</span>
            </div>

            <div class="cart-controls">
                <button onclick="changeQuantity('${item.id}', -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity('${item.id}', 1)">+</button>
            </div>

            <button class="btn btn-sm btn-danger" onclick="removeFromCart('${item.id}')">X</button>
        `;

        cartItems.appendChild(row);
    });

    totalPrice.textContent = "$" + total;
}

function changeQuantity(id, change) {
    const item = cart.find(i => i.id === id);

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showCart();
}

function clearCart() {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showCart();
}

function toggleCart() {
    showCart();
}

loadProducts();
