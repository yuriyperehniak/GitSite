let db_url = "https://raw.githubusercontent.com/Xssenex/ProductMarket/refs/heads/main/db.json"
const urlParams = new URLSearchParams(window.location.search)
const id = urlParams.get("id")
const userProfileDiv = document.querySelector("#user_profile")

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        let user = data.users.find(user => user.id == id)
        console.log(user);
        userProfileDiv.innerHTML = `
            <h2>${user.name}</h2>
            <p>Surname: ${user.surname}</p>
            <img src="${user.photo_url}" alt="${user.name}">
            <p>Balance: ${user.balance}</p>
        `;
   let user_products = data.products.filter(product => product.seller_id == id);
   let userProductsDiv = document.querySelector("#user-products");
   user_products.forEach(product => {
    let productCard = document.createElement("div")
    productCard.classList.add("product-card")
    productCard.innerHTML = `
        <h3>${product.name}</h3>
        <img src="${product.photo_url}" alt="${product.name}">
        <p>Price: ${product.price}</p>
        <p>${product.description}</p>
        <a href="userProfile.html?id=${product.seller_id}">Seller Profile</a>
    `
    userProductsDiv.appendChild(productCard)
})
});
