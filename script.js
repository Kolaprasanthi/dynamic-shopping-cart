const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
const errorMessage = document.getElementById('error-message');

let totalPrice = 0;


function updateTotalPrice(amount) {

  totalPrice = Math.round((totalPrice + amount) * 100) / 100;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

function showError(message) {
  errorMessage.textContent = message;
}

function createCartItem(name, price) {
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = price;
  li.dataset.quantity = 1;

  const nameSpan = document.createElement('span');
  nameSpan.className = 'item-name';
  nameSpan.textContent = `${name} - $${price.toFixed(2)}`;

  const quantityInput = document.createElement('input');
  quantityInput.type = 'number';
  quantityInput.className = 'quantity';
  quantityInput.min = '1';
  quantityInput.step = '1';
  quantityInput.value = '1';
  quantityInput.setAttribute('aria-label', `Quantity for ${name}`);

  const lineTotal = document.createElement('span');
  lineTotal.className = 'line-total';
  lineTotal.textContent = `$${price.toFixed(2)}`;

  const removeButton = document.createElement('button');
  removeButton.className = 'remove';
  removeButton.textContent = 'Remove';

  li.append(nameSpan, quantityInput, lineTotal, removeButton);
  return li;
}

function addProduct() {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  if (!name) {
    showError('Please enter a product name.');
    productNameInput.focus();
    return;
  }
  if (!Number.isFinite(price) || price <= 0) {
    showError('Please enter a valid price greater than 0.');
    productPriceInput.focus();
    return;
  }

  showError('');
  cart.appendChild(createCartItem(name, price));
  updateTotalPrice(price);

  productNameInput.value = '';
  productPriceInput.value = '';
  productNameInput.focus();
}


function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  const quantity = parseInt(item.dataset.quantity, 10);
  updateTotalPrice(-price * quantity);
  item.remove();
}

function updateQuantity(event) {
  const input = event.target;
  const item = input.closest('li');
  const price = parseFloat(item.dataset.price);
  const oldQuantity = parseInt(item.dataset.quantity, 10);

  let newQuantity = parseInt(input.value, 10);
  if (!Number.isInteger(newQuantity) || newQuantity < 1) {
    newQuantity = oldQuantity;       // revert invalid input
    input.value = oldQuantity;
    showError('Quantity must be a whole number of at least 1.');
    return;
  }

  showError('');
  item.dataset.quantity = newQuantity;
  item.querySelector('.line-total').textContent = `$${(price * newQuantity).toFixed(2)}`;
  updateTotalPrice(price * (newQuantity - oldQuantity));
}


addProductButton.addEventListener('click', addProduct);

[productNameInput, productPriceInput].forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addProduct();
  });
});

cart.addEventListener('click', (event) => {
  if (event.target.matches('button.remove')) removeItem(event);
});

cart.addEventListener('change', (event) => {
  if (event.target.matches('input.quantity')) updateQuantity(event);
});
