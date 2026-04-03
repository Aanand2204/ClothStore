import { state } from '../services/state';
import { fetchProducts, sendChatMessage } from '../services/api';
import { renderHeader } from '../components/Header';
import { renderHero } from '../components/Hero';
import { renderChatbot } from '../components/Chatbot';
import { navigate } from '../router';

export async function renderHome() {
  if (state.products.length === 0 || state.currentCategory !== '') {
    const data = await fetchProducts(state.currentCategory);
    state.products = data;
  }
  
  document.getElementById('app').innerHTML = `
    ${renderHeader()}
    ${renderHero()}
    <div class="products-section">
      <h2 class="section-title">Our Products</h2>
      <div class="category-buttons" id="category-container">
        <button type="button" class="category-btn" onclick="handleCatClick('')" style="cursor:pointer">All</button>
        <button type="button" class="category-btn" onclick="handleCatClick('men')" style="cursor:pointer">Men</button>
        <button type="button" class="category-btn" onclick="handleCatClick('women')" style="cursor:pointer">Women</button>
        <button type="button" class="category-btn" onclick="handleCatClick('kids')" style="cursor:pointer">Kids</button>
      </div>
      <div class="products-grid">
        ${state.products.map(p => `
          <div class="product-card" data-id="${p.id}">
            <div class="product-image">
              ${p.image ? `<img src="${p.image}" alt="${p.name}" />` : '<span class="product-placeholder">Product Image</span>'}
            </div>
            <div class="product-info">
              <h3 class="product-name">${p.name}</h3>
              <p class="product-desc">${p.description}</p>
              <div class="product-footer">
                <span class="product-price">₹${p.price}</span>
                <span class="product-category">${p.category}</span>
              </div>
              <button class="add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    ${renderChatbot()}
  `;
  
  setupHomeEvents();
}

window.handleCatClick = async function(cat) {
  state.currentCategory = cat;
  const data = await fetchProducts(cat);
  state.products = data;
  renderHome();
};

function setupHomeEvents() {
  document.querySelectorAll('#category-container .category-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.querySelector(`#category-container .category-btn[onclick="handleCatClick('${state.currentCategory}')"]`);
  if (activeBtn) activeBtn.classList.add('active');
  
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-to-cart-btn')) {
        e.stopPropagation();
        state.cartItemCount++;
        alert('Added to cart');
        renderHome();
      } else {
        navigate(`#/product/${card.dataset.id}`);
      }
    });
  });
  
  document.getElementById('chatToggle')?.addEventListener('click', () => {
    state.chatOpen = !state.chatOpen;
    renderHome();
  });
  
  document.getElementById('chatSend')?.addEventListener('click', handleChatSend);
  document.getElementById('chatInput')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChatSend();
  });
  
  document.querySelectorAll('.product-recommendation').forEach(el => {
    el.addEventListener('click', () => {
      navigate(`#/product/${el.dataset.id}`);
    });
  });
  
  document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
}

async function handleChatSend() {
  const input = document.getElementById('chatInput');
  state.chatInput = input.value;
  if (!state.chatInput) return;
  
  state.chatMessages = [...state.chatMessages, { sender: 'user', text: state.chatInput }];
  state.chatLoading = true;
  renderHome();
  
  try {
    const data = await sendChatMessage(state.chatInput);
    state.chatMessages = [...state.chatMessages, {
      sender: 'bot',
      type: data.type,
      data: data.data,
      message: data.message
    }];
  } catch (err) {
    console.error(err);
  } finally {
    state.chatLoading = false;
    state.chatInput = '';
    renderHome();
  }
}

function handleLogout() {
  localStorage.removeItem('user');
  state.user = null;
  navigate('#/login');
}
