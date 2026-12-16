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
                <img src="${product.photo_url}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p>Price: ${product.price}</p>
            `
            productDiv.appendChild(productCard)

        })
    })

