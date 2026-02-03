<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="admin-sidebar">
      <div class="admin-logo">
        <i class="pi pi-shopping-cart"></i>
        <h2>Admin Panel</h2>
      </div>
      
      <nav class="admin-nav">
        <router-link to="/admin" class="nav-item">
          <i class="pi pi-chart-line"></i>
          <span>Dashboard</span>
        </router-link>
        <router-link to="/admin/products" class="nav-item">
          <i class="pi pi-box"></i>
          <span>Sản phẩm</span>
        </router-link>
        <router-link to="/admin/orders" class="nav-item">
          <i class="pi pi-shopping-bag"></i>
          <span>Đơn hàng</span>
        </router-link>
        <router-link to="/admin/customers" class="nav-item">
          <i class="pi pi-users"></i>
          <span>Khách hàng</span>
        </router-link>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="admin-main">
      <!-- Header -->
      <header class="admin-header">
        <h1>{{ pageTitle }}</h1>
        <div class="admin-actions">
          <button @click="logout" class="btn-logout">
            <i class="pi pi-sign-out"></i>
            Đăng xuất
          </button>
        </div>
      </header>

      <!-- Content -->
      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const pageTitle = computed(() => {
  const titles = {
    'AdminDashboard': 'Dashboard',
    'AdminProducts': 'Quản lý Sản phẩm',
    'AdminOrders': 'Quản lý Đơn hàng',
    'AdminCustomers': 'Quản lý Khách hàng'
  };
  return titles[route.name] || 'Admin';
});

const logout = () => {
  localStorage.removeItem('isAdmin');
  router.push('/');
};
</script>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
  background: #f5f5f5;
}

.admin-sidebar {
  width: 260px;
  background: #1e293b;
  color: white;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.admin-logo {
  padding: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.admin-logo i {
  font-size: 2rem;
  color: #3b82f6;
}

.admin-logo h2 {
  margin: 0;
  font-size: 1.5rem;
}

.admin-nav {
  flex: 1;
  padding: 1rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  color: #cbd5e1;
  text-decoration: none;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  transition: all 0.2s;
}

.nav-item:hover {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.nav-item.router-link-active {
  background: #3b82f6;
  color: white;
}

.nav-item i {
  font-size: 1.25rem;
}

.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.admin-header {
  background: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.admin-header h1 {
  margin: 0;
  font-size: 1.75rem;
  color: #1e293b;
}

.btn-logout {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}

.btn-logout:hover {
  background: #dc2626;
}

.admin-content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}
</style>
