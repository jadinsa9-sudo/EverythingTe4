let searchInput = document.getElementById("search");
let productsList = document.getElementById("products");
let products = ["Screen", "Keyboard", "Headset", "Mouse", "Computer"];

searchInput.addEventListener("input", () => {
  filterProducts();
});

function filterProducts() {
  let searchTerm = searchInput.value.toLowerCase();
  let filteredProducts = products.filter(product => product.toLowerCase().includes(searchTerm));
  console.log(filteredProducts);
  showProducts(filteredProducts);
};

function showProducts(filteredProducts) {
  productsList.innerHTML = "";
  for (let i = 0; i < filteredProducts.length; i++) {
    let li = document.createElement("li");
    li.textContent = filteredProducts[i];
    productsList.appendChild(li);
  };
};
showProducts(products);
