let db_url = "https://raw.githubusercontent.com/Xssenex/ProductMarket/refs/heads/main/db.json"
let productDiv = document.querySelector(".products")

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        console.log(data)
    })

