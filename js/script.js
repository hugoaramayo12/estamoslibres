let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById("cart-count").textContent = count;
}
updateCartCount();

function toggleCart() {
    alert("El carrito está en construcción. Pronto se mostrará acá la vista completa.");
}

function addToCart(product) {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
        exists.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} agregado al carrito ✔`);
}
