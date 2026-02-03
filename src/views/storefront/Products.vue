<template>
  <div class="storefront-products">
    <div class="container">
      <h1>Sản phẩm</h1>
      
      <div class="filters">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Tìm kiếm sản phẩm..." 
          class="search-input"
        />
        <select v-model="selectedCategory" class="category-filter">
          <option value="">Tất cả danh mục</option>
          <option value="laptop">Laptop</option>
          <option value="phone">Điện thoại</option>
          <option value="tablet">Máy tính bảng</option>
        </select>
      </div>

      <div class="products-grid">
        <div v-for="product in filteredProducts" :key="product.id" class="product-card">
          <router-link :to="`/products/${product.id}`" class="product-link">
            <img :src="product.image" :alt="product.name" />
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="description">{{ product.description }}</p>
              <p class="price">{{ formatCurrency(product.price) }}</p>
            </div>
          </router-link>
          <button @click="addToCart(product)" class="btn-add-cart">
            <i class="pi pi-shopping-cart"></i>
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useCart } from '@/composables/useCart';

const { addToCart: addItemToCart } = useCart();

const searchQuery = ref('');
const selectedCategory = ref('');

const products = ref([
  {
    id: 1,
    name: 'Laptop Dell XPS 13',
    description: 'Laptop cao cấp, hiệu năng mạnh mẽ',
    price: 25000000,
    category: 'laptop',
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    description: 'Điện thoại thông minh cao cấp',
    price: 28000000,
    category: 'phone',
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 3,
    name: 'Samsung Galaxy S24',
    description: 'Smartphone Android hàng đầu',
    price: 22000000,
    category: 'phone',
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 4,
    name: 'MacBook Pro M3',
    description: 'Laptop cho chuyên gia sáng tạo',
    price: 45000000,
    category: 'laptop',
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 5,
    name: 'iPad Pro',
    description: 'Máy tính bảng đa năng',
    price: 23000000,
    category: 'tablet',
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 6,
    name: 'Samsung Galaxy Tab S9',
    description: 'Tablet Android cao cấp',
    price: 18000000,
    category: 'tablet',
    image: 'https://via.placeholder.com/300'
  }
]);

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCategory = !selectedCategory.value || product.category === selectedCategory.value;
    return matchesSearch && matchesCategory;
  });
});

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

const addToCart = (product) => {
  addItemToCart(product);
  alert(`Đã thêm ${product.name} vào giỏ hàng!`);
};
</script>

<style scoped>
.storefront-products {
  padding: 3rem 0;
  min-height: calc(100vh - 300px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

h1 {
  text-align: center;
  font-size: 2.5rem;
  margin: 0 0 2rem 0;
  color: #1e293b;
}

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input,
.category-filter {
  padding: 0.75rem 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
}

.search-input {
  flex: 1;
}

.category-filter {
  min-width: 200px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-8px);
}

.product-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.product-card img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.product-info {
  padding: 1.5rem;
}

.product-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  color: #1e293b;
}

.description {
  color: #64748b;
  margin: 0.5rem 0;
  font-size: 0.9rem;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #3b82f6;
  margin: 0.5rem 0;
}

.btn-add-cart {
  width: calc(100% - 3rem);
  margin: 0 1.5rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}

.btn-add-cart:hover {
  background: #2563eb;
}
</style>
