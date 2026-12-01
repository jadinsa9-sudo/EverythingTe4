const shoppingList = document.getElementById("cart");
const priceLbl = document.getElementById("price");
const priceNotMomsLbl = document.getElementById("price!moms");
let cart = [];


function add50CAL() {
  const Bullet = {
    name: "50 CAL",
    price: 50,
    type: "API",
  };
  addToCart(Bullet);
};

function add20mm() {
  const Bullet = {
    name: "20 mm",
    price: 200,
    type: "HE",
  };
  addToCart(Bullet);
};

function add45mm() {
  const Bullet = {
    name: "45 mm",
    price: 1000,
    type: "APHE",
  };
  addToCart(Bullet);
};

function addToCart(item) {
  cart.push(item);
  shoppingList.innerHTML = cart.map(item => `<li>${item.type} ${item.name} (${item.price} kr)</li>`).join(" ");
  priceNotMomsLbl.innerText = `Total: ${cart.reduce((acc, item) => acc + item.price, 0)} kr`;
  priceLbl.innerText = `Total VAT: ${cart.reduce((acc, item) => acc + item.price + item.price * 0.25, 0)} kr`;
};

function emptyCart() {
  cart = [];
  shoppingList.innerHTML = "";
  priceNotMomsLbl.innerHTML = "Total: 0 kr";
  priceLbl.innerText = "Total: 0 kr";
};
