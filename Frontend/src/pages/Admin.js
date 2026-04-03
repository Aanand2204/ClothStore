import { state, resetAdminForm } from '../services/state';
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../services/api';
import { renderHeader } from '../components/Header';

export async function renderAdmin() {
  const data = await fetchProducts();
  state.productList = data;
  
  document.getElementById('app').innerHTML = `
    ${renderHeader()}
    <div class="admin-page">
      <h1 class="admin-title">Admin Dashboard</h1>
      <div class="admin-form">
        <h2 class="admin-form-title">${state.isEditing ? 'Edit Product' : 'Add New Product'}</h2>
        <div class="form-grid">
          <input placeholder="Name" class="form-input" id="adminName" value="${state.adminForm.name}" />
          <input placeholder="Description" class="form-input" id="adminDesc" value="${state.adminForm.description}" />
          <input placeholder="Price" type="number" class="form-input" id="adminPrice" value="${state.adminForm.price || ''}" />
          
          <div class="form-col-span">
            <label class="form-label">Category:</label>
            <div class="category-buttons" id="adminCategoryButtons">
              ${['men', 'women', 'kids', 'accessories'].map(cat => `
                <button class="category-btn ${state.adminForm.category === cat ? 'active' : ''}" data-cat="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</button>
              `).join('')}
            </div>
          </div>
          
          <div class="form-col-span">
            <label class="form-label">${state.isEditing ? 'Change Image (optional):' : 'Product Image:'}</label>
            <input type="file" accept="image/png, image/jpeg, image/jpg" id="adminImage" class="form-input" style="width: 100%;" />
            ${state.adminForm.image && !state.imageFile ? `<p style="font-size: 0.875rem; color: #6b7280; margin-top: 0.5rem;">Current image: ${state.adminForm.image}</p>` : ''}
          </div>
          
          <div class="form-col-span">
            <label class="form-label">Select Sizes:</label>
            <div class="checkbox-group">
              ${['S', 'M', 'L', 'XL', 'XXL'].map(size => `
                <label class="checkbox-label">
                  <input type="checkbox" ${state.adminForm.size?.includes(size) ? 'checked' : ''} data-size="${size}" />
                  <span>${size}</span>
                </label>
              `).join('')}
            </div>
          </div>
          
          <div class="form-col-span">
            <label class="form-label">Color:</label>
            <input placeholder="Enter color (e.g., Black, Blue, Red)" class="form-input" style="width: 100%;" id="adminColor" value="${Array.isArray(state.adminForm.color) ? state.adminForm.color.join(', ') : state.adminForm.color || ''}" />
          </div>
        </div>
        
        <div class="form-actions">
          ${state.isEditing ? `
            <button id="updateProductBtn" class="btn btn-blue">Update Product</button>
            <button id="cancelEditBtn" class="btn btn-outline">Cancel</button>
          ` : `
            <button id="addProductBtn" class="btn btn-success">Add Product</button>
          `}
        </div>
      </div>
      
      <h2 class="product-list-title">Product List</h2>
      <div class="product-list-grid">
        ${state.productList.map(p => `
          <div class="product-list-item">
            <img src="${p.image}" alt="${p.name}" />
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <p class="price">₹${p.price}</p>
            <p class="meta">Category: ${p.category}</p>
            <p class="meta">Sizes: ${p.size?.join(', ') || 'N/A'}</p>
            <div class="product-actions">
              <button class="edit-btn" data-id="${p._id}">Edit</button>
              <button class="delete-btn" data-id="${p._id}">Delete</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  setupAdminEvents();
}

function setupAdminEvents() {
  document.querySelectorAll('[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.adminForm.category = btn.dataset.cat;
      renderAdmin();
    });
  });
  
  document.querySelectorAll('[data-size]').forEach(cb => {
    cb.addEventListener('change', () => {
      const size = cb.dataset.size;
      const currentSizes = state.adminForm.size || [];
      if (cb.checked) {
        state.adminForm.size = [...currentSizes, size];
      } else {
        state.adminForm.size = currentSizes.filter(s => s !== size);
      }
    });
  });
  
  document.getElementById('addProductBtn')?.addEventListener('click', handleAddProduct);
  document.getElementById('updateProductBtn')?.addEventListener('click', handleUpdateProduct);
  document.getElementById('cancelEditBtn')?.addEventListener('click', () => {
    resetAdminForm();
    renderAdmin();
  });
  
  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = state.productList.find(p => p._id === btn.dataset.id);
      editProduct(product);
    });
  });
  
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => handleDeleteProduct(btn.dataset.id));
  });
  
  document.getElementById('adminImage')?.addEventListener('change', (e) => {
    state.imageFile = e.target.files?.[0] || null;
  });
}

function editProduct(product) {
  state.isEditing = true;
  state.editId = product._id;
  state.imageFile = null;
  const colorValue = product.color ? (typeof product.color === 'string' ? product.color.split(',').map(c => c.trim()) : product.color) : [];
  state.adminForm = {
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    image: product.image,
    size: product.size || [],
    color: colorValue
  };
  renderAdmin();
}

async function handleAddProduct() {
  const adminForm = state.adminForm;
  adminForm.name = document.getElementById('adminName').value;
  adminForm.description = document.getElementById('adminDesc').value;
  adminForm.price = Number(document.getElementById('adminPrice').value);
  adminForm.color = document.getElementById('adminColor').value.split(',').map(c => c.trim()).filter(c => c);
  
  if (!adminForm.name || !adminForm.description || !adminForm.price || !adminForm.category) {
    alert('Please fill in all fields');
    return;
  }
  
  const formData = new FormData();
  formData.append('name', adminForm.name);
  formData.append('description', adminForm.description);
  formData.append('price', String(adminForm.price));
  formData.append('category', adminForm.category);
  formData.append('size', adminForm.size?.join(',') || 'M,L');
  formData.append('color', adminForm.color?.join(', ') || 'Black');
  if (state.imageFile) formData.append('image', state.imageFile);
  
  await addProduct(formData);
  alert('Product Added ✅');
  resetAdminForm();
  renderAdmin();
}

async function handleUpdateProduct() {
  const adminForm = state.adminForm;
  adminForm.name = document.getElementById('adminName').value;
  adminForm.description = document.getElementById('adminDesc').value;
  adminForm.price = Number(document.getElementById('adminPrice').value);
  adminForm.color = document.getElementById('adminColor').value.split(',').map(c => c.trim()).filter(c => c);
  
  if (!adminForm.name || !adminForm.description || !adminForm.price || !adminForm.category) {
    alert('Please fill in all fields');
    return;
  }
  
  if (state.imageFile) {
    const formData = new FormData();
    formData.append('name', adminForm.name);
    formData.append('description', adminForm.description);
    formData.append('price', String(adminForm.price));
    formData.append('category', adminForm.category);
    formData.append('size', adminForm.size?.join(',') || 'M,L');
    formData.append('color', adminForm.color?.join(', ') || 'Black');
    formData.append('image', state.imageFile);
    await updateProduct(state.editId, formData, true);
  } else {
    await updateProduct(state.editId, { ...adminForm, size: adminForm.size || ['M', 'L'], color: adminForm.color || ['Black'] });
  }
  
  alert('Product Updated ✅');
  resetAdminForm();
  renderAdmin();
}

async function handleDeleteProduct(id) {
  await deleteProduct(id);
  state.productList = state.productList.filter(p => p._id !== id);
  renderAdmin();
}
