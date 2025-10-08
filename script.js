// Art & Craft Store Data
const products = [
  {
    id: 1,
    name: "Handmade Clay Vase",
    price: 1200,
    handmadeBy: "Rina Sharma",
    stock: 5,
    image: "C:/Users/SSD/Desktop/javascript/art-card/img/Clay Vase.webp",
    category: "Home Decor",
    description: "Beautifully handcrafted clay vase perfect for home decor."
  },
  {
    id: 2,
    name: "Wooden Sculpture",
    price: 2200,
    handmadeBy: "Amit Verma",
    stock: 3,
    image: "C:/Users/SSD/Desktop/javascript/art-card/img/Sculpture.webp",
    category: "Sculpture",
    description: "Detailed wooden sculpture carved with precision and love."
  },
  {
    id: 3,
    name: "Abstract Canvas Painting",
    price: 3500,
    handmadeBy: "Nisha Patel",
    stock: 7,
    image: "C:/Users/SSD/Desktop/javascript/art-card/img/Canvas Painting.webp",
    category: "Painting",
    description: "Colorful abstract painting that adds life to any room."
  },
  {
    id: 4,
    name: "Beaded Necklace",
    price: 900,
    handmadeBy: "Priya Singh",
    stock: 10,
    image: "C:/Users/SSD/Desktop/javascript/art-card/img/Beaded Necklace.webp",
    category: "Jewelry",
    description: "Elegant hand-beaded necklace made with natural materials."
  },
  {
    id: 5,
    name: "Macrame Wall Hanging",
    price: 1800,
    handmadeBy: "Rohit Das",
    stock: 4,
    image: "C:/Users/SSD/Desktop/javascript/art-card/img/Macrame.webp",
    category: "Decor",
    description: "Stylish macrame wall hanging to elevate your interior look."
  }
];

// Display Products
const container = document.getElementById("productContainer");

function displayProducts(items) {
  container.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="card-content">
        <h3>${item.name}</h3>
        <p><strong>By:</strong> ${item.handmadeBy}</p>
        <p><strong>Category:</strong> ${item.category}</p>
        <p><strong>Stock:</strong> ${item.stock}</p>
        <p class="price">₹${item.price}</p>
        <p>${item.description}</p>
        <button onclick="buyNow('${item.name}')">🛒 Buy Now</button>
      </div>
    `;
    container.appendChild(card);
  });
}

displayProducts(products);

// Search Function
document.getElementById("searchBox").addEventListener("input", function (e) {
  const search = e.target.value.toLowerCase();
  const filtered = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.handmadeBy.toLowerCase().includes(search)
  );
  displayProducts(filtered);
});

// Buy Now Click
function buyNow(name) {
  alert(`Thank you for showing interest in "${name}"!`);
}
