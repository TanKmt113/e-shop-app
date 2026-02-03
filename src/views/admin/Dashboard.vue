<template>
  <div class="dashboard">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background: #3b82f6;">
          <i class="pi pi-shopping-bag"></i>
        </div>
        <div class="stat-info">
          <h3>Tổng đơn hàng</h3>
          <p class="stat-number">{{ stats.totalOrders }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: #10b981;">
          <i class="pi pi-dollar"></i>
        </div>
        <div class="stat-info">
          <h3>Doanh thu</h3>
          <p class="stat-number">{{ formatCurrency(stats.revenue) }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: #f59e0b;">
          <i class="pi pi-box"></i>
        </div>
        <div class="stat-info">
          <h3>Sản phẩm</h3>
          <p class="stat-number">{{ stats.totalProducts }}</p>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: #8b5cf6;">
          <i class="pi pi-users"></i>
        </div>
        <div class="stat-info">
          <h3>Khách hàng</h3>
          <p class="stat-number">{{ stats.totalCustomers }}</p>
        </div>
      </div>
    </div>

    <div class="recent-orders">
      <h2>Đơn hàng gần đây</h2>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Sản phẩm</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in recentOrders" :key="order.id">
              <td>{{ order.id }}</td>
              <td>{{ order.customer }}</td>
              <td>{{ order.items }} sản phẩm</td>
              <td>{{ formatCurrency(order.total) }}</td>
              <td>
                <span :class="['status-badge', order.status]">
                  {{ getStatusText(order.status) }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const stats = ref({
  totalOrders: 1245,
  revenue: 125430000,
  totalProducts: 89,
  totalCustomers: 456
});

const recentOrders = ref([
  { id: '#ORD001', customer: 'Nguyễn Văn A', items: 3, total: 1500000, status: 'pending' },
  { id: '#ORD002', customer: 'Trần Thị B', items: 2, total: 980000, status: 'processing' },
  { id: '#ORD003', customer: 'Lê Văn C', items: 1, total: 450000, status: 'completed' },
  { id: '#ORD004', customer: 'Phạm Thị D', items: 4, total: 2100000, status: 'completed' },
  { id: '#ORD005', customer: 'Hoàng Văn E', items: 2, total: 750000, status: 'processing' }
]);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

const getStatusText = (status) => {
  const statusMap = {
    pending: 'Chờ xử lý',
    processing: 'Đang xử lý',
    completed: 'Hoàn thành'
  };
  return statusMap[status];
};
</script>

<style scoped>
.dashboard {
  max-width: 1400px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  display: flex;
  gap: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.75rem;
}

.stat-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  color: #64748b;
  font-weight: 500;
}

.stat-number {
  margin: 0;
  font-size: 1.75rem;
  font-weight: bold;
  color: #1e293b;
}

.recent-orders {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.recent-orders h2 {
  margin: 0 0 1.5rem 0;
  color: #1e293b;
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f8fafc;
}

th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #475569;
  border-bottom: 2px solid #e2e8f0;
}

td {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  color: #1e293b;
}

tbody tr:hover {
  background: #f8fafc;
}

.status-badge {
  padding: 0.375rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
}

.status-badge.pending {
  background: #fef3c7;
  color: #92400e;
}

.status-badge.processing {
  background: #dbeafe;
  color: #1e40af;
}

.status-badge.completed {
  background: #d1fae5;
  color: #065f46;
}
</style>
