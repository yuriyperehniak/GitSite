let db_url = "https://raw.githubusercontent.com/Xssenex/ProductMarket/refs/heads/main/db.json"
let productDiv = document.querySelector(".products")

let products = []
let cart = []

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        products = data.products;
        products.forEach(product => {
            let productCard = document.createElement("div")
            productCard.classList.add("product-card")
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <img src="${product.photo_url}" alt="${product.name}">
                <p>Price: ${product.price}</p>
                <p>${product.description}</p>
                <a href="userProfile.html?id=${product.seller_id}">Seller Profile</a>
                <button class="buy-button" onclick=buyProduct(${product.id})>Buy</button>
            `
            productDiv.appendChild(productCard)

        })
    })

function openCart() {
    document.getElementById("cart-products").classList.toggle("hide");
}

function buyProduct(productId) {
    let product = products.find(p => p.id === productId);
    console.log(product);
    cart.push(product);
    updateCart();
}

function updateCart() {
    let cartProductsDiv = document.getElementById("cart-products");
    cartProductsDiv.innerHTML = "";
    cart.forEach(product => {
        let cart_item = document.createElement("div");
        cart_item.classList.add("cart-item");
        cart_item.innerHTML = `
            <img src="${product.photo_url}">
            <p>${product.name}</p>
            <p>Price: ${product.price}</p>
        `;
        cartProductsDiv.appendChild(cart_item);
    });
    localStorage.setItem("cart", JSON.stringify(cart));
}

cart = JSON.parse(localStorage.getItem('cart'))