let cart = [];
let total = 0;
let itemId = 0; // contador para IDs únicos

// Agregar producto al carrito
function addToCart(product, price) {
  // Verificar si el producto ya está en el carrito
  const existingItem = cart.find(item => item.product === product);

  if (existingItem) {
    existingItem.quantity += 1; // sumamos 1 si ya existe
  } else {
    cart.push({ id: itemId++, product, price, quantity: 1 }); // nuevo producto
  }

  total += price;
  renderCart();
}

// Renderiza el carrito en pantalla
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = ""; // limpia la lista

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.product} x${item.quantity} - $${item.price * item.quantity}`;

    // Botón para eliminar una unidad
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => removeFromCart(item.product); // elimina por producto

    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });

  cartTotal.textContent = `Total: $${total}`;
}

// Eliminar producto o restar cantidad
function removeFromCart(product) {
  const item = cart.find(p => p.product === product);
  if (item) {
    item.quantity -= 1;         // restamos 1 unidad
    total -= item.price;

    if (item.quantity === 0) {
      // si la cantidad llega a 0, eliminamos del carrito
      cart = cart.filter(p => p.product !== product);
    }

    renderCart();
  }
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.carousel').forEach(carousel => {
    let currentSlide = 0;
    const items = carousel.querySelectorAll('.carousel-item');
    const prevButton = carousel.querySelector('.prev');
    const nextButton = carousel.querySelector('.next');

    if (!items.length || !prevButton || !nextButton) return; // evita errores

    // Mostrar primera diapositiva
    items[currentSlide].classList.add('active');

    // Función para mover diapositiva
    function moveSlide(direction) {
      items[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + direction + items.length) % items.length;
      items[currentSlide].classList.add('active');
    }

    // Conectar botones
    prevButton.addEventListener('click', () => moveSlide(-1));
    nextButton.addEventListener('click', () => moveSlide(1));
  });
});