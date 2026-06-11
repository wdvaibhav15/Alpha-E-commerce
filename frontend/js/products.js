const products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    image: "https://images.pexels.com/photos/6592698/pexels-photo-6592698.jpeg",
    description: "High-performance laptop",
  },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    image: "https://images.pexels.com/photos/569062/pexels-photo-569062.png",
    description: "Latest Android smartphone",
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000,
    image: "https://images.pexels.com/photos/12920900/pexels-photo-12920900.jpeg",
    description: "Wireless Bluetooth headphones",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 5000,
    image: "https://images.pexels.com/photos/437038/pexels-photo-437038.jpeg",
    description: "Fitness tracking smart watch",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 4500,
    image: "https://images.pexels.com/photos/34877295/pexels-photo-34877295.jpeg",
    description: "RGB backlit tactile mechanical keyboard",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 1800,
    image: "https://images.pexels.com/photos/9161032/pexels-photo-9161032.jpeg",
    description: "Ergonomic 2.4GHz wireless optical mouse",
  },
  {
    id: 7,
    name: "Gaming Monitor",
    price: 18500,
    image: "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg",
    description: "27-inch 144Hz refresh rate gaming monitor",
  },
  {
    id: 8,
    name: "Bluetooth Speaker",
    price: 3500,
    image: "https://images.pexels.com/photos/4917455/pexels-photo-4917455.jpeg",
    description: "Portable waterproof bass Bluetooth speaker",
  },
  {
    id: 9,
    name: "External Hard Drive",
    price: 6200,
    image: "https://images.pexels.com/photos/6429164/pexels-photo-6429164.jpeg",
    description: "2TB USB 3.0 portable external hard drive",
  },
  {
    id: 10,
    name: "Webcam Ultra HD",
    price: 4200,
    image: "https://images.pexels.com/photos/27574914/pexels-photo-27574914.jpeg",
    description: "1080p autofocus webcam with dual microphone",
  },
  {
    id: 11,
    name: "Tablet",
    price: 32000,
    image: "https://images.pexels.com/photos/6372989/pexels-photo-6372989.jpeg",
    description: "10-inch display tablet with stylus support",
  },
  {
    id: 12,
    name: "DSLR Camera",
    price: 68000,
    image: "https://images.pexels.com/photos/11882783/pexels-photo-11882783.jpeg",
    description: "24.1 MP digital SLR camera with kit lens",
  },
  {
    id: 13,
    name: "Noise Cancelling Earbuds",
    price: 8900,
    image: "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg",
    description: "True wireless earbuds with active noise cancellation",
  },
  {
    id: 14,
    name: "Power Bank",
    price: 2200,
    image: "https://images.pexels.com/photos/3921695/pexels-photo-3921695.jpeg",
    description: "20000mAh fast charging portable power bank",
  },
  {
    id: 15,
    name: "Desk Mat",
    price: 1200,
    image: "https://images.pexels.com/photos/18295021/pexels-photo-18295021.jpeg",
    description: "Large waterproof PU leather mouse pad and desk protector",
  }
];

const productsContainer = document.getElementById("products");

products.forEach((product) => {
  productsContainer.innerHTML += `
<div class="card">

<img src="${product.image}">

<div class="card-content">

<h3>${product.name}</h3>

<p class="price">
₹${product.price}
</p>

<br>

<button onclick="viewProduct(${product.id})">
View Details
</button>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>
`;
});

function viewProduct(id) {
  localStorage.setItem("selectedProduct", id);

  window.location.href = "product.html";
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = products.find((item) => item.id === id);

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product Added To Cart");
}
