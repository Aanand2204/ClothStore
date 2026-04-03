import './style.css';
import { router } from './router';
import { state, getUser } from './services/state';

// Initialize application
window.addEventListener('hashchange', router);

window.addEventListener('DOMContentLoaded', () => {
  const checkUser = () => {
    state.user = getUser();
  };
  
  checkUser();
  
  window.addEventListener('storage', (e) => {
    if (e.key === 'user') {
      checkUser();
      router();
    }
  });
  
  window.addEventListener('user-login', () => {
    checkUser();
    router();
  });
  
  router();
});