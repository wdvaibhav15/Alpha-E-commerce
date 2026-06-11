let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");

let total = 0;

function renderCart() {
  cartItems.innerHTML = "";

  total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartItems.innerHTML += `
<div class="cart-item">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<button onclick="removeItem(${index})">
Remove
</button>

</div>
`;
  });

  document.getElementById("totalPrice").innerText = `Total: ₹${total}`;
}

function removeItem(index) {
  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

async function checkout() {
  if (cart.length === 0) {
    alert("Cart is Empty");

    return;
  }

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    alert("Please Login First");

    return;
  }

  const response = await fetch("http://localhost:5000/api/orders", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      userId: currentUser._id,
      products: cart,
      total: total,
    }),
  });

  const data = await response.json();

  alert(data.message);

  localStorage.removeItem("cart");

  cart = [];

  renderCart();
}

renderCart();
