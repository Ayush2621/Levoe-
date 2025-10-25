document.addEventListener("DOMContentLoaded", () => {
  // ---------- NAVBAR TOGGLE ----------
  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.getElementById("nav-links");

  if (menuIcon) {
    menuIcon.addEventListener("click", () => {
      navLinks.classList.toggle("show");
      menuIcon.textContent = navLinks.classList.contains("show") ? "✖" : "☰";
    });
  }

  // ---------- PRODUCT DATA ----------
  const products = {
    1: { name: "Classic Levoe T-Shirt", price: "₹399", img: "design4.jpg", details: "Comfortable cotton T-shirt with Levoe logo." },
    2: { name: "Levoe Graphic T-Shirt", price: "₹399", img: "design10.jpg", details: "Trendy graphic design T-shirt for all occasions." },
    3: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design11.jpg", details: "Stylish premium black T-shirt made from 100% cotton." },
    4: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design5.jpg", details: "Stylish premium black T-shirt made from 100% cotton." },
    5: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design6.jpg", details: "Stylish premium black T-shirt made from 100% cotton." },
    6: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design7.jpg", details: "Stylish premium black T-shirt made from 100% cotton." },
    7: { name: "Levoe Premium White T-Shirt", price: "₹399", img: "design8.jpg", details: "Stylish premium white T-shirt made from 100% cotton." },
    8: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design9.jpg", details: "Stylish premium black T-shirt made from 100% cotton." },
    9: { name: "Levoe Premium White T-Shirt", price: "₹399", img: "design12.jpg", details: "Stylish premium white T-shirt made from 100% cotton." },
   10: { name: "Levoe Premium White T-Shirt", price: "₹399", img: "design15.jpg", details: "Stylish premium white T-shirt made from 100% cotton." },
   11: { name: "Levoe Premium White T-Shirt", price: "₹399", img: "design17.jpg", details: "Stylish premium white T-shirt made from 100% cotton." },
   12: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design18.jpg", details: "Stylish premium black T-shirt made from 100% cotton." },
   13: { name: "Levoe Premium Black T-Shirt", price: "₹399", img: "design19.jpg", details: "Trendy graphic design T-shirt for all occasions." },
  };

  // ---------- PRODUCT DETAIL PAGE ----------
  const productDetails = document.getElementById("product-details");
  if (productDetails) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const p = products[id];

    if (p) {
      productDetails.innerHTML = `
        <img src="${p.img}" alt="${p.name}" width="300" />
        <h2>${p.name}</h2>
        <p><b>Price:</b> ${p.price}</p>
        <p>${p.details}</p>
        <label>Size:</label>
        <select id="size">
          <option>M</option>
          <option>L</option>
          <option>XL</option>
        </select>
        <br><br>
        <button onclick="contactWhatsApp('${encodeURIComponent(p.name)}','${encodeURIComponent(p.img)}','${encodeURIComponent(p.price)}','${encodeURIComponent(p.details)}')">
          Contact on WhatsApp
        </button>
      `;
    }
  }
});

// ---------- VIEW PRODUCT ----------
function viewProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// ---------- WHATSAPP CONTACT FUNCTION ----------
function contactWhatsApp(productName, imgUrl, price, details) {
  const size = document.getElementById("size").value;

  const message = `
Hello Levoe Team 👕,

I'm interested in the following T-shirt:

🧢 *Product:* ${decodeURIComponent(productName)}
📏 *Size:* ${size}
💰 *Price:* ${decodeURIComponent(price)}
📄 *Details:* ${decodeURIComponent(details)}

🖼️ *Product Image:* ${decodeURIComponent(imgUrl)}

Please share more information or help me place an order.
`;

  const phone = '919640150675'; // Your WhatsApp number (without +)
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

