<template>
  <div class="admin-orders">
    <h2>Quản lý Đơn hàng</h2>

    <div class="orders-table">
      <table>
        <thead>
          <tr>
            <th>Mã đơn</th>
            <th>Khách hàng</th>
            <th>Email</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Ngày đặt</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.customer }}</td>
            <td>{{ order.email }}</td>
            <td>{{ formatCurrency(order.total) }}</td>
            <td>
              <select v-model="order.status" @change="updateStatus(order)" class="status-select">
                <option value="pending">Chờ xử lý</option>
                <option value="processing">Đang xử lý</option>
                <option value="completed">Hoàn thành</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </td>
            <td>{{ order.date }}</td>
            <td>
              <button @click="viewOrder(order)" class="btn-view">
                <i class="pi pi-eye"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const orders = ref([
  {
    id: '#ORD001',
    customer: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    total: 1500000,
    status: 'pending',
    date: '2026-02-01'
  },
  {
    id: '#ORD002',
    customer: 'Trần Thị B',
    email: 'tranthib@email.com',
    total: 980000,
    status: 'processing',
    date: '2026-02-02'
  },
  {
    id: '#ORD003',
    customer: 'Lê Văn C',
    email: 'levanc@email.com',
    total: 450000,
    status: 'completed',
    date: '2026-02-03'
  }
]);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

const updateStatus = (order) => {
  alert(`Đã cập nhật trạng thái đơn hàng ${order.id}`);
};

const viewOrder = (order) => {
  alert(`Xem chi tiết đơn hàng ${order.id}`);
};
</script>

<style scoped>
.admin-orders {
  max-width: 1400px;
}

.admin-orders h2 {
  margin: 0 0 2rem 0;
  color: #1e293b;
}

.orders-table {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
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

.status-select {
  padding: 0.5rem;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  cursor: pointer;
}

.btn-view {
  padding: 0.5rem 1rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-view:hover {
  background: #2563eb;
}
</style>
