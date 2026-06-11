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
    image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg",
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
    image: "https://images.pexels.com/photos/1038935/pexels-photo-1038935.jpeg",
    description: "Portable waterproof bass Bluetooth speaker",
  },
  {
    id: 9,
    name: "External Hard Drive",
    price: 6200,
    image: "https://images.pexels.com/photos/4006567/pexels-photo-4006567.jpeg",
    description: "2TB USB 3.0 portable external hard drive",
  },
  {
    id: 10,
    name: "Webcam Ultra HD",
    price: 4200,
    image: "https://images.pexels.com/photos/7212001/pexels-photo-7212001.jpeg",
    description: "1080p autofocus webcam with dual microphone",
  },
  {
    id: 11,
    name: "Tablet",
    price: 32000,
    image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg",
    description: "10-inch display tablet with stylus support",
  },
  {
    id: 12,
    name: "DSLR Camera",
    price: 68000,
    image: "https://images.pexels.com/photos/51383/photo-camera-camera-lens-canon-51383.jpeg",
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
    image: "https://images.pexels.com/photos/4072681/pexels-photo-4072681.jpeg",
    description: "20000mAh fast charging portable power bank",
  },
  {
    id: 15,
    name: "Desk Mat",
    price: 1200,
    image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg",
    description: "Large waterproof PU leather mouse pad and desk protector",
  }
];

const id = Number(localStorage.getItem("selectedProduct"));

const product = products.find((item) => item.id === id);

document.getElementById("productDetails").innerHTML = `

<img src="${product.image}">

<h1>${product.name}</h1>

<br>

<h2>₹${product.price}</h2>

<br>

<p>${product.description}</p>

<br>

<button onclick="addToCart()">
Add To Cart
</button>
`;

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added To Cart");
}
