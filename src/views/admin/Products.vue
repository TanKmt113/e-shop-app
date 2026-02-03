<template>
  <div class="admin-products">
    <div class="page-header">
      <h2>Quản lý Sản phẩm</h2>
      <button @click="showAddModal = true" class="btn-primary">
        <i class="pi pi-plus"></i>
        Thêm sản phẩm
      </button>
    </div>

    <div class="products-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <img :src="product.image" :alt="product.name" />
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="price">{{ formatCurrency(product.price) }}</p>
          <p class="stock">Kho: {{ product.stock }}</p>
          <div class="product-actions">
            <button @click="editProduct(product)" class="btn-edit">
              <i class="pi pi-pencil"></i>
            </button>
            <button @click="deleteProduct(product.id)" class="btn-delete">
              <i class="pi pi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal thêm/sửa sản phẩm (có thể bổ sung sau) -->
  </div>
</template>

<script setup>
import { ref } from 'vue';

const showAddModal = ref(false);

const products = ref([
  {
    id: 1,
    name: 'Laptop Dell XPS 13',
    price: 25000000,
    stock: 15,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    price: 28000000,
    stock: 8,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 3,
    name: 'Samsung Galaxy S24',
    price: 22000000,
    stock: 12,
    image: 'https://via.placeholder.com/200'
  }
]);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

const editProduct = (product) => {
  alert(`Chỉnh sửa: ${product.name}`);
};

const deleteProduct = (id) => {
  if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
    products.value = products.value.filter(p => p.id !== id);
  }
};
</script>

<style scoped>
.admin-products {
  max-width: 1400px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-header h2 {
  margin: 0;
  color: #1e293b;
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #2563eb;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info {
  padding: 1rem;
}

.product-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  color: #1e293b;
}

.price {
  font-size: 1.25rem;
  font-weight: bold;
  color: #3b82f6;
  margin: 0.5rem 0;
}

.stock {
  color: #64748b;
  margin: 0.5rem 0;
}

.product-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn-edit,
.btn-delete {
  flex: 1;
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: opacity 0.2s;
}

.btn-edit {
  background: #3b82f6;
  color: white;
}

.btn-delete {
  background: #ef4444;
  color: white;
}

.btn-edit:hover,
.btn-delete:hover {
  opacity: 0.9;
}
</style>
