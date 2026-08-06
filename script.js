// Application State
let cart = [];
let bookedClasses = [];

// --- Filter Classes Functionality ---
function filterClasses(category) {
  const cards = document.querySelectorAll('.class-card');
  const buttons = document.querySelectorAll('.tab-btn');

  // Set active state for filter tab buttons
  buttons.forEach(btn => btn.classList.remove('active'));
  if (window.event && window.event.target) {
    window.event.target.classList.add('active');
  }

  // Show/Hide Cards
  cards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// --- Cart Drawer Management ---
function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.toggle('active');
}

function addToCart(itemName, price) {
  cart.push({ name: itemName, price: price });
  updateCartUI();
  
  // Auto-open drawer to show item added
  const drawer = document.getElementById('cart-drawer');
  if (!drawer.classList.contains('active')) {
    drawer.classList.add('active');
  }
}

function updateCartUI() {
  const cartCount = document.getElementById('cart-count');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTotal = document.getElementById('cart-total');

  // Update badge count
  cartCount.innerText = cart.length;

  // Render items list
  cartItemsList.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Your cart is empty.</p>';
  } else {
    cart.forEach((item) => {
      total += item.price;
      const itemRow = document.createElement('div');
      itemRow.classList.add('cart-item');
      itemRow.innerHTML = `
        <span>${item.name}</span>
        <strong>$${item.price.toFixed(2)}</strong>
      `;
      cartItemsList.appendChild(itemRow);
    });
  }

  // Update total price
  cartTotal.innerText = total.toFixed(2);
}

// --- Member Portal & Booking Functionality ---
function bookItem(name, schedule) {
  // Check if item is already booked
  const exists = bookedClasses.some(item => item.name === name);
  
  if (!exists) {
    bookedClasses.push({ name: name, schedule: schedule });
    alert(`Successfully booked: ${name} (${schedule})!\nYou can view this inside your Member Portal.`);
  } else {
    alert(`You are already signed up for ${name}.`);
  }
}

function showPortal() {
  const list = document.getElementById('booked-classes-list');
  list.innerHTML = '';

  if (bookedClasses.length === 0) {
    list.innerHTML = '<li>No upcoming classes or run clubs booked yet.</li>';
  } else {
    bookedClasses.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${item.name}</strong> — <span>${item.schedule}</span>`;
      list.appendChild(li);
    });
  }

  document.getElementById('portal-modal').classList.add('active');
}

function closePortal() {
  document.getElementById('portal-modal').classList.remove('active');
}

function manageBookings() {
  alert('Redirecting to full schedule calendar...');
}

// --- Modals Control ---
function openModal(modalId) {
  const modal = document.getElementById(`${modalId}-modal`);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  if (modalId) {
    const modal = document.getElementById(`${modalId}-modal`);
    if (modal) modal.classList.remove('active');
  } else {
    // Fallback for general close
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
  }
}

function handleSignUp(event) {
  event.preventDefault();
  alert('Welcome to AJDL Fitness! Your membership application has been submitted.');
  closeModal('signup');
}

// --- Close Modals when clicking Outside Overlay ---
window.onclick = function(event) {
  const signupModal = document.getElementById('signup-modal');
  const portalModal = document.getElementById('portal-modal');

  if (event.target === signupModal) {
    closeModal('signup');
  }
  if (event.target === portalModal) {
    closePortal();
  }
};
