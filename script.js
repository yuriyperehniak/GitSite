let db_url = "https://raw.githubusercontent.com/Xssenex/ProductMarket/refs/heads/main/db.json"
let productDiv = document.querySelector(".products")

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        console.log(data)
        let products = data.products;
        products.forEach(product => {
            let productCard = document.createElement("div")
            productCard.classList.add("product-card")
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <img src="${product.photo_url}" alt="${product.name}">
                <p>Price: ${product.price}</p>
                <p>${product.description}</p>
                <a href="userProfile.html?id=${product.seller_id}">Seller Profile</a>
                <button class="buy-button" onclick="buyProduct('${product.id}')">Buy</button>
            `
            productDiv.appendChild(productCard)

        })
    })
function openCart() {
    document.getElementById("cart-products").classList.toggle("hide");
}

function butProduct(productId) {

}