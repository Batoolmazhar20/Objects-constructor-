function Store(data) {
  this.products = data;
}


Store.prototype.showProducts = function () {
  var container = document.getElementById("products");
  container.innerHTML = "";

  this.products.forEach(function (p, index) {
    container.innerHTML += `
      <div class="col-md-3">
        <div class="card p-2">
          <img src="${p.image}" class="card-img-top">
          <div class="card-body text-center">
            <h5>${p.name}</h5>
            <p>PKR ${p.price}</p>

            <button class="btn btn-success btn-sm"
              onclick="addToCart(${index})">
              Add to Cart
            </button>

          </div>
        </div>
      </div>
    `;
  });
};


var storeData = [
  { name: "Laptop", price: 80000, image: "images/img1.png" },
  { name: "Mobile", price: 60000, image: "images/img2.png" },
  { name: "Headphones", price: 5000, image: "images/img3.png" },
  { name: "Watch", price: 7000, image: "images/img4.png" },
  { name: "Keyboard", price: 3000, image: "images/img5.png" },
  { name: "Mouse", price: 2000, image: "images/img6.png" },
  { name: "Speaker", price: 9000, image: "images/img7.png" },
  { name: "Camera", price: 6000, image: "images/img8.png" },
  { name: "Tablet", price: 4000, image: "images/img9.png" },
  { name: "Smart TV", price: 5000, image: "images/img10.png" },
  { name: "Power bank", price: 2000, image: "images/img11.png" },
  { name: "Charger", price: 1200, image: "images/img12.png" },
];


var myStore = new Store(storeData);


myStore.showProducts();



var cart = [];
var cartList = document.getElementById("cartList");

// add to cart
function addToCart(index) {
  cart.push(storeData[index]);
  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";

  cart.forEach(function (item) {
    cartList.innerHTML += `
      <li>${item.name} - PKR ${item.price}</li>
    `;
  });
}