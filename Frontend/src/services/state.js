// Global application state
export const state = {
  user: null,
  cartItemCount: 0,
  chatOpen: false,
  chatMessages: [],
  chatInput: '',
  chatLoading: false,
  currentCategory: '',
  products: [],
  productList: [],
  
  // State for admin
  isEditing: false,
  editId: null,
  adminForm: {
    name: '',
    description: '',
    price: 0,
    category: 'men',
    image: '',
    size: [],
    color: []
  },
  imageFile: null
};

export function getUser() {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    state.user = JSON.parse(storedUser);
    return state.user;
  }
  return null;
}

export function setUser(userData) {
  state.user = userData;
  if (userData) {
    localStorage.setItem('user', JSON.stringify(userData));
  } else {
    localStorage.removeItem('user');
  }
}

export function resetAdminForm() {
  state.isEditing = false;
  state.editId = null;
  state.imageFile = null;
  state.adminForm = {
    name: '',
    description: '',
    price: 0,
    category: 'men',
    image: '',
    size: [],
    color: []
  };
}
