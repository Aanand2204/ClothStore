import { state, getUser } from './services/state';
import { renderHome } from './pages/Home';
import { renderAuth } from './pages/Auth';
import { renderAdmin } from './pages/Admin';
import { renderProductDetail } from './pages/ProductDetail';

export function navigate(path) {
  window.location.hash = path;
}

export function router() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1);
  
  state.user = getUser();
  
  if (path === '/login') {
    renderAuth();
  } else if (path === '/register') {
    renderAuth();
  } else if (path === '/admin') {
    if (!state.user || state.user.role !== 'admin') {
      navigate('/login');
      return;
    }
    renderAdmin();
  } else if (path.startsWith('/product/')) {
    const id = path.split('/')[2];
    renderProductDetail(id);
  } else {
    if (!state.user) {
      navigate('/login');
      return;
    }
    renderHome();
  }
}
