console.log("Script Loaded");
console.log("hello");

const userBtn = document.getElementById("userBtn");

console.log(userBtn);

if (userBtn) {
  userBtn.onclick = function () {
    const user = localStorage.getItem("username");

    if (user) {
      window.location.href = "profile.html";
    } else {
      window.location.href = "login.html";
    }
  };
}

//search button
document.getElementById("searchBtn").addEventListener("click", () => {
  let searchText = prompt("Enter Food Name");

  if (!searchText) return;

  let found = false;

  document.querySelectorAll(".food-card").forEach((card) => {
    let foodName = card.querySelector("h5").innerText.toLowerCase();

    if (foodName.includes(searchText.toLowerCase())) {
      alert("Food is available");

      card.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      card.style.border = "4px solid red";

      setTimeout(() => {
        card.style.border = "none";
      }, 3000);

      found = true;
    }
  });

  if (!found) {
    alert("Food Item Not Found");
  }
});

// =====================
// ADD TO CART
// =====================

let cartCount = Number(localStorage.getItem("cartCount")) || 0;

const cartBadge = document.getElementById("cartCount");

if (cartBadge) {
  cartBadge.textContent = cartCount;
}

let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

document.querySelectorAll(".food-card button").forEach((btn) => {
  btn.addEventListener("click", () => {
    let card = btn.closest(".food-card");

    let name = card.querySelector("h5").innerText;
    let price = card.querySelector("p").innerText;

    cartItems.push({
      name,
      price,
    });

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    let count = cartItems.length;

    localStorage.setItem("cartCount", count);

    const badge = document.getElementById("cartCount");

    if (badge) {
      badge.textContent = count;
    }

    alert(name + " Added To Cart");
  });
});

document.getElementById("cartBtn").addEventListener("click", () => {
  window.location.href = "cart.html";
});

