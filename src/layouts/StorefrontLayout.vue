<template>
  <div class="storefront-layout">
    <!-- Header -->
    <header class="storefront-header">
      <div class="header-container">
        <router-link to="/" class="logo">
          <i class="pi pi-shopping-cart"></i>
          <span>E-Shop</span>
        </router-link>

        <nav class="main-nav">
          <router-link to="/">Trang chủ</router-link>
          <router-link to="/products">Sản phẩm</router-link>
        </nav>

        <div class="header-actions">
          <router-link to="/cart" class="cart-btn">
            <i class="pi pi-shopping-cart"></i>
            <span class="cart-badge" v-if="cartCount > 0">{{ cartCount }}</span>
          </router-link>
          <button @click="goToAdmin" class="admin-link">
            <i class="pi pi-cog"></i>
            Admin
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="storefront-main">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="storefront-footer">
      <div class="footer-container">
        <div class="footer-section">
          <h3>E-Shop</h3>
          <p>Website bán hàng trực tuyến</p>
        </div>
        <div class="footer-section">
          <h4>Liên hệ</h4>
          <p>Email: support@eshop.com</p>
          <p>Điện thoại: 0123-456-789</p>
        </div>
        <div class="footer-section">
          <h4>Theo dõi chúng tôi</h4>
          <div class="social-links">
            <i class="pi pi-facebook"></i>
            <i class="pi pi-twitter"></i>
            <i class="pi pi-instagram"></i>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 E-Shop. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCart } from '@/composables/useCart';

const router = useRouter();
const { cart } = useCart();

const cartCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0);
});

const goToAdmin = () => {
  // Mặc định cho phép truy cập admin (có thể thêm login page sau)
  localStorage.setItem('isAdmin', 'true');
  router.push('/admin');
};
</script>

<style scoped>
.storefront-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.storefront-header {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #1e293b;
  font-size: 1.5rem;
  font-weight: bold;
}

.logo i {
  font-size: 2rem;
  color: #3b82f6;
}

.main-nav {
  display: flex;
  gap: 2rem;
}

.main-nav a {
  text-decoration: none;
  color: #64748b;
  font-weight: 500;
  transition: color 0.2s;
}

.main-nav a:hover,
.main-nav a.router-link-active {
  color: #3b82f6;
}

.header-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.cart-btn {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0.75rem;
  color: #1e293b;
  font-size: 1.5rem;
  text-decoration: none;
  transition: color 0.2s;
}

.cart-btn:hover {
  color: #3b82f6;
}

.cart-badge {
  position: absolute;
  top: 0;
  right: 0;
  background: #ef4444;
  color: white;
  font-size: 0.75rem;
  padding: 0.125rem 0.375rem;
  border-radius: 10px;
  font-weight: bold;
}

.admin-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s;
}

.admin-link:hover {
  background: #2563eb;
}

.storefront-main {
  flex: 1;
  background: #f8fafc;
}

.storefront-footer {
  background: #1e293b;
  color: white;
  padding: 3rem 0 1rem;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-section h3,
.footer-section h4 {
  margin-bottom: 1rem;
}

.footer-section p {
  color: #cbd5e1;
  margin: 0.5rem 0;
}

.social-links {
  display: flex;
  gap: 1rem;
  font-size: 1.5rem;
}

.social-links i {
  cursor: pointer;
  transition: color 0.2s;
}

.social-links i:hover {
  color: #3b82f6;
}

.footer-bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  color: #cbd5e1;
}
</style>
