const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

let cart = [];

function renderBooks(filteredBooks = books) {
  bookList.innerHTML = "";
  filteredBooks.forEach(book => {
    const bookDiv = document.createElement("div");
    bookDiv.className = "book";
    bookDiv.innerHTML = `
      <img src="${book.image}" alt="${book.title}" />
      <h3>${book.title}</h3>
      <p>৳${book.price}</p>
      <p>${book.description.substring(0, 50)}...</p>
      <button onclick="showDetails(${book.id})">Details</button>
    `;
    bookList.appendChild(bookDiv);
  });
}

function showDetails(id) {
  const book = books.find(b => b.id === id);
  document.getElementById("modalImage").src = book.image;
  document.getElementById("modalTitle").textContent = book.title;
  document.getElementById("modalDescription").textContent = book.description;
  document.getElementById("modalPrice").textContent = `৳${book.price}`;
  document.getElementById("addToCartBtn").onclick = () => addToCart(book);
  document.getElementById("productModal").classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function addToCart(book) {
  cart.push(book);
  updateCartUI();
  closeModal("productModal");
}

function updateCartUI() {
  cartCount.textContent = cart.length;
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${item.title} - ৳${item.price.toFixed(2)} <button onclick="removeFromCart(${index})">❌</button>`;
    cartItems.appendChild(li);
    total += item.price;
  });
  totalPrice.textContent = `৳${total.toFixed(2)}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

document.getElementById("cartBtn").onclick = () => {
  document.getElementById("cartModal").classList.remove("hidden");
};

document.getElementById("signInBtn").onclick = () => {
  document.getElementById("signInModal").classList.remove("hidden");
};

document.getElementById("signUpBtn").onclick = () => {
  document.getElementById("signUpModal").classList.remove("hidden");
};

searchInput.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = books.filter(b => b.title.toLowerCase().includes(value));
  renderBooks(filtered);
});

renderBooks();
