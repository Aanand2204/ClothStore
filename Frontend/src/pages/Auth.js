import { state, setUser } from '../services/state';
import { login, register } from '../services/api';
import { navigate } from '../router';

export function renderAuth() {
  document.getElementById('app').innerHTML = `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-tabs">
          <button class="auth-tab active" data-tab="login">Login</button>
          <button class="auth-tab" data-tab="register">Register</button>
        </div>
        
        <div id="loginForm" class="auth-form">
          <h2 class="auth-title">Welcome Back 👋</h2>
          <p id="loginError" class="auth-error"></p>
          <input type="email" id="loginEmail" class="auth-input" placeholder="Enter Email" />
          <input type="password" id="loginPassword" class="auth-input" placeholder="Enter Password" />
          <button id="loginBtn" class="auth-btn">Login</button>
        </div>
        
        <div id="registerForm" class="auth-form" style="display: none;">
          <h2 class="auth-title">Create Account 🚀</h2>
          <p id="regError" class="auth-error"></p>
          <input type="text" id="regName" class="auth-input" placeholder="Enter Name" />
          <input type="email" id="regEmail" class="auth-input" placeholder="Enter Email" />
          <input type="password" id="regPassword" class="auth-input" placeholder="Enter Password" />
          <button id="regBtn" class="auth-btn">Register</button>
        </div>
      </div>
    </div>
  `;
  
  setupAuthEvents();
}

function setupAuthEvents() {
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      if (tab.dataset.tab === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
      } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
      }
    });
  });
  
  document.getElementById('loginBtn')?.addEventListener('click', handleLogin);
  document.getElementById('regBtn')?.addEventListener('click', handleRegister);
}

async function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const errorEl = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');
  
  errorEl.textContent = '';
  btn.textContent = 'Logging in...';
  
  try {
    const data = await login(email, password);
    
    if (data.error) {
      errorEl.textContent = data.error;
      btn.textContent = 'Login';
      return;
    }
    
    setUser(data);
    window.dispatchEvent(new Event('user-login'));
    
    if (data.role === 'admin') {
      navigate('#/admin');
    } else {
      navigate('#/');
    }
  } catch (err) {
    errorEl.textContent = 'Something went wrong. Try again.';
  }
  
  btn.textContent = 'Login';
}

async function handleRegister() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const errorEl = document.getElementById('regError');
  const btn = document.getElementById('regBtn');
  
  errorEl.textContent = '';
  btn.textContent = 'Registering...';
  
  try {
    const data = await register(name, email, password);
    
    if (data.error) {
      errorEl.textContent = data.error;
      btn.textContent = 'Register';
      return;
    }
    
    alert('Registration successful! Please login.');
    document.querySelector('.auth-tab[data-tab="login"]').click();
  } catch (err) {
    errorEl.textContent = 'Something went wrong. Try again.';
  }
  
  btn.textContent = 'Register';
}
