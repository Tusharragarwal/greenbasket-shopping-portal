// =========================
// GREENBASKET SCRIPT
// =========================

// Initialize cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count everywhere
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// =========================
// SHOP NOW BUTTON
// =========================

const shopBtn = document.querySelector(".shop-btn");

if (shopBtn) {
    shopBtn.addEventListener("click", () => {
        window.location.href = "products.html";
    });
}

// =========================
// LOGIN BUTTON
// =========================

const navLoginBtn = document.querySelector(".login-btn");

if (navLoginBtn) {
    navLoginBtn.addEventListener("click", () => {
        window.location.href = "login.html";
    });
}

// =========================
// LOGIN PAGE
// =========================

const loginFormBtn = document.getElementById("login-btn");

if (loginFormBtn) {

    loginFormBtn.addEventListener("click", () => {

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        if (email === "" || password === "") {

            alert("Please fill all fields");

            return;
        }

        alert("Login Successful ✅");

        localStorage.setItem("user", email);

        window.location.href = "index.html";

    });

}

// =========================
// ADD TO CART
// =========================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const product =
            button.dataset.product;

        const price =
            button.dataset.price;

        cart.push({
            product,
            price
        });

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        updateCartCount();

        alert(product + " added to cart ✅");

    });

});

// =========================
// LOAD CART ITEMS
// =========================

function loadCart() {

    const cartContainer =
        document.getElementById("cart-items");

    const totalElement =
        document.getElementById("total-price");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += parseInt(item.price);

        cartContainer.innerHTML += `

            <div class="cart-item">
                <h3>${item.product}</h3>

                <p>₹${item.price}</p>

                <button
                onclick="removeItem(${index})">
                Remove
                </button>
            </div>

        `;
    });

    if (totalElement) {
        totalElement.textContent =
            "₹" + total;
    }

}

// =========================
// REMOVE ITEM
// =========================

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    loadCart();

}

// =========================
// CLEAR CART
// =========================

function clearCart() {

    localStorage.removeItem("cart");

    cart = [];

    updateCartCount();

    loadCart();

    alert("Cart cleared ✅");

}

// =========================
// CHECKOUT
// =========================

const checkoutBtn =
    document.getElementById("checkout-btn");

if (checkoutBtn) {

    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Cart is empty");

            return;
        }

        alert(
            "Order placed successfully "
        );

        localStorage.removeItem("cart");

        cart = [];

        updateCartCount();

        loadCart();

    });

}

// =========================
// LOGOUT
// =========================

const logoutBtn =
    document.getElementById("logout-btn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("user");

        alert("Logged Out");

        window.location.href =
            "login.html";

    });

}

// =========================
// GREETING USER
// =========================

const userEmail =
    localStorage.getItem("user");

const userText =
    document.getElementById("user-name");

if (userText && userEmail) {

    userText.textContent =
        "Welcome, " + userEmail;

}

// =========================
// RUN ON PAGE LOAD
// =========================

updateCartCount();

loadCart();