
let cartItems = []; 

export function initCart() {
  const basketBtn = document.querySelector('.header__user-btn .header__user-text')?.closest('.header__user-btn');
  const basket = document.querySelector('.basket');
  const cartCounter = document.querySelector('.header__user-count');

  if (!basketBtn || !basket || !cartCounter) return;


  basketBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation(); 
    basket.classList.toggle('basket--active');
  });


  document.addEventListener('click', (e) => {
    if (!basket.contains(e.target) && !basketBtn.contains(e.target)) {
      basket.classList.remove('basket--active');
    }
  });

  updateCartDisplay();
}

export function addToCart(product) {
  const existing = cartItems.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }
  updateCartDisplay();
}

export function removeFromCart(productId) {
  cartItems = cartItems.filter(item => item.id !== productId);
  updateCartDisplay();
}

function increaseQuantity(productId) {
  const item = cartItems.find(item => item.id === productId);
  if (item) {
    item.quantity += 1;
    updateCartDisplay();
  }
}

function decreaseQuantity(productId) {
  const item = cartItems.find(item => item.id === productId);
  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {

      removeFromCart(productId);
      return;
    }
    updateCartDisplay();
  }
}

function calculateTotal() {
  return cartItems.reduce((sum, item) => sum + item.price.new * item.quantity, 0);
}

function updateCartDisplay() {
  const basketList = document.querySelector('.basket__list');
  const emptyBlock = document.querySelector('.basket__empty-block');
  const cartCounter = document.querySelector('.header__user-count');
  const basket = document.querySelector('.basket');

  if (!basketList || !emptyBlock || !cartCounter || !basket) return;

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  cartCounter.textContent = totalCount;

  const oldTotalBlock = basket.querySelector('.basket__total-block');
  if (oldTotalBlock) oldTotalBlock.remove();

  if (cartItems.length === 0) {
    emptyBlock.style.display = 'block';
    basketList.innerHTML = '';
  } else {
    emptyBlock.style.display = 'none';
    basketList.innerHTML = cartItems.map(item => createBasketItem(item)).join('');

    const totalBlock = document.createElement('div');
    totalBlock.className = 'basket__total-block';
    totalBlock.innerHTML = `
      <div class="basket__total">
        Итого: <span class="basket__total-sum">${calculateTotal().toLocaleString('ru-RU')}</span> ₽
      </div>
      <a class="basket__link btn" href="#">Перейти к оформлению</a>
    `;
    basket.appendChild(totalBlock);
  }

  attachBasketHandlers();
}

function createBasketItem(item) {
  const itemTotal = item.price.new * item.quantity;
  return `
    <li class="basket__item" data-id="${item.id}">
      <div class="basket__img"><img src="${item.image}" alt="${item.name}" height="60" width="60"></div>
      <div class="basket__info">
        <span class="basket__name">${item.name}</span>
      </div>
      <span class="basket__price">${item.price.new.toLocaleString('ru-RU')} ₽</span>
        <span class="basket__item-total">${itemTotal.toLocaleString('ru-RU')} ₽</span>
      <button class="basket__close" type="button" data-id="${item.id}">
        <svg width="24" height="24"><use xlink:href="images/sprite.svg#icon-close"></use></svg>
      </button>
      <div class="basket__quantity">
          <button class="basket__quantity-btn basket__decrease" type="button" data-id="${item.id}">–</button>
          <span class="basket__quantity-value">${item.quantity}</span>
          <button class="basket__quantity-btn basket__increase" type="button" data-id="${item.id}">+</button>
        </div>
    </li>
  `;
}

function attachBasketHandlers() {

  document.querySelectorAll('.basket__close').forEach(btn => {
    btn.removeEventListener('click', handleRemove); 
    btn.addEventListener('click', handleRemove);
  });


  document.querySelectorAll('.basket__increase').forEach(btn => {
    btn.removeEventListener('click', handleIncrease);
    btn.addEventListener('click', handleIncrease);
  });


  document.querySelectorAll('.basket__decrease').forEach(btn => {
    btn.removeEventListener('click', handleDecrease);
    btn.addEventListener('click', handleDecrease);
  });
}

function handleRemove(e) {
  e.preventDefault();
  e.stopPropagation(); 
  const id = Number(e.currentTarget.dataset.id);
  removeFromCart(id);
}

function handleIncrease(e) {
  e.preventDefault();
  e.stopPropagation();
  const id = Number(e.currentTarget.dataset.id);
  increaseQuantity(id);
}

function handleDecrease(e) {
  e.preventDefault();
  e.stopPropagation();
  const id = Number(e.currentTarget.dataset.id);
  decreaseQuantity(id);
}