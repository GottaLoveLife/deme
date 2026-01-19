const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');

menu.addEventListener('click', function() {
  menu.classList.toggle('is-active');
  menuLinks.classList.toggle('active');
});

const registerForm = document.getElementById('registerForm');

const message = document.getElementById('formMessage');
let messageTimeout;

if (registerForm) {
  registerForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');

    if (password.value !== confirmPassword.value) {
      message.style.color = 'red';
      message.textContent = 'Passwords do not match';
      return;
    }
    if (password.value.length < 6) {
      message.style.color = 'red';
      message.textContent = 'Password must be at least 6 characters';
      return;
    }
    clearTimeout(messageTimeout);

    message.style.color = 'lightgreen';
    message.textContent = 'Registration successful!';

    registerForm.reset();

    messageTimeout = setTimeout(() => {
      message.textContent = '';
    }, 3000);
  });
}


const burger = document.getElementById("mobile-menu");

if (burger && menu) {
  burger.addEventListener("click", function () {
    menu.classList.toggle("active");
  });
}



async function loadProducts() {
  try {
    const response = await fetch(
      "https://fakestoreapi.com/products/category/electronics"
    );
    const products = await response.json();
    const container = document.getElementById("productsContainer");
    container.innerHTML = "";
    products.slice(0, 4).forEach(product => {
      container.innerHTML += `
        <div class="product__card">
          <img src="${product.image}" alt="${product.title}">
          <h2>${product.title}</h2>
          <p>${product.price} $</p>
        </div>
      `;
    });
  } catch (error) {
    console.error("შეცდომა მონაცემების მიღებისას:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadProducts);

const cookieConsent = document.getElementById("cookie-consent");
const acceptBtn = document.getElementById("cookie-accept");
const declineBtn = document.getElementById("cookie-decline");

cookieConsent.style.display = "flex";
acceptBtn.addEventListener("click", () => {
  cookieConsent.style.display = "none";
});

declineBtn.addEventListener("click", () => {
  cookieConsent.style.display = "none";
});
