let db_url = "https://raw.githubusercontent.com/Xssenex/ProductMarket/refs/heads/main/db.json"
const urlParams = new URLSearchParams(window.location.search)
const id = urlParams.get("id")
alert(id)

fetch(db_url)
    .then(response => response.json())
    .then(data => {
        let user = data.users.find(user => user.id === id)
        console.log(user);
    });