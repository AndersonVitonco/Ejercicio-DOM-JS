
const cartButton = document.querySelector('.add-to-cart-btn');
const stockStatus = document.getElementById('stock-status');


cartButton.addEventListener('click', function () {
  stockStatus.textContent = "¡Agregado al carrito!";
});
