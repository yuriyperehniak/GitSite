let db_url = "https://raw.githubusercontent.com/Xssenex/ProductMarket/refs/heads/main/db.json?token=GHSAT0AAAAAAER6TTFLBTMH5OUZCK3RCJCQ2YZSMHA"
let productDiv = document.querySelector(".products")

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        console.log(data)
    })

