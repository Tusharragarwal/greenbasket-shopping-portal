// Store cart items
let cart = [];

// Add product to cart
function addToCart(productName, price) {
    const product = {
        name: productName,
        price: price
    };

    cart.push(product);

    alert(productName + " added to cart!");

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Load cart from local storage
function loadCart() {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    displayCart();
}

// Display cart items
function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalPriceElement = document.getElementById("total-price");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                </div>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    totalPriceElement.textContent = total;
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "Order placed successfully!\nThank you for shopping with GreenBasket."
    );

    cart = [];

    localStorage.removeItem("cart");

    displayCart();
}

// Run when page loads
window.onload = function () {
    loadCart();
};