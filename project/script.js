let cart = [];

function addProduct() {
    let product = document.getElementById("product").value;

    cart.push(product);

    showCart();
}

function plus(i) {
    if (cart[i] < 10) {
        cart[i]++;
        showCart();
    }
}

function minus(i) {
    if (cart[i] > 1) {
        cart[i]--;
        showCart();
    }
}

function removeItem(i) {
    cart.splice(i, 1);
    showCart();
}

function showCart() {
    let text = "";

    for (let i = 0; i < cart.length; i++) {
        text += `
        <div class="item">
            ${cart[i]}
            <button onclick="removeItem(${i})">Видалити</button>
        </div>
        `;
    }

    document.getElementById("cart").innerHTML = text;
}