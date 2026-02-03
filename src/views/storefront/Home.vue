<template>
  <div class="storefront-home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Chào mừng đến E-Shop</h1>
        <p>Mua sắm trực tuyến dễ dàng và tiện lợi</p>
        <router-link to="/products" class="btn-hero">
          Khám phá ngay
        </router-link>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-section">
      <div class="container">
        <h2>Sản phẩm nổi bật</h2>
        <div class="products-grid">
          <div v-for="product in featuredProducts" :key="product.id" class="product-card">
            <img :src="product.image" :alt="product.name" />
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="price">{{ formatCurrency(product.price) }}</p>
              <button @click="addToCart(product)" class="btn-add-cart">
                <i class="pi pi-shopping-cart"></i>
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="categories-section">
      <div class="container">
        <h2>Danh mục sản phẩm</h2>
        <div class="categories-grid">
          <div v-for="category in categories" :key="category.id" class="category-card">
            <i :class="['pi', category.icon]"></i>
            <h3>{{ category.name }}</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCart } from '@/composables/useCart';

const { addToCart: addItemToCart } = useCart();

const featuredProducts = ref([
  {
    id: 1,
    name: 'Laptop Dell XPS 13',
    price: 25000000,
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    price: 28000000,
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 3,
    name: 'Samsung Galaxy S24',
    price: 22000000,
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 4,
    name: 'MacBook Pro M3',
    price: 45000000,
    image: 'https://via.placeholder.com/300'
  }
]);

const categories = ref([
  { id: 1, name: 'Laptop', icon: 'pi-desktop' },
  { id: 2, name: 'Điện thoại', icon: 'pi-mobile' },
  { id: 3, name: 'Máy tính bảng', icon: 'pi-tablet' },
  { id: 4, name: 'Phụ kiện', icon: 'pi-cog' }
]);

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
.storefront-home {
  width: 100%;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 2rem;
  text-align: center;
}

.hero-content h1 {
  font-size: 3rem;
  margin: 0 0 1rem 0;
}

.hero-content p {
  font-size: 1.5rem;
  margin: 0 0 2rem 0;
  opacity: 0.9;
}

.btn-hero {
  display: inline-block;
  padding: 1rem 2rem;
  background: white;
  color: #667eea;
  text-decoration: none;
  border-radius: 50px;
  font-weight: bold;
  font-size: 1.1rem;
  transition: transform 0.2s;
}

.btn-hero:hover {
  transform: scale(1.05);
}

.featured-section,
.categories-section {
  padding: 4rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.container h2 {
  text-align: center;
  font-size: 2rem;
  margin: 0 0 3rem 0;
  color: #1e293b;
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

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #3b82f6;
  margin: 0.5rem 0 1rem 0;
}

.btn-add-cart {
  width: 100%;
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

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.category-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s;
}

.category-card:hover {
  transform: translateY(-4px);
}

.category-card i {
  font-size: 3rem;
  color: #3b82f6;
  margin-bottom: 1rem;
}

.category-card h3 {
  margin: 0;
  color: #1e293b;
}
</style>
