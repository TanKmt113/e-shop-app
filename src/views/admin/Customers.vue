<template>
  <div class="admin-customers">
    <h2>Quản lý Khách hàng</h2>

    <div class="customers-table">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Email</th>
            <th>Điện thoại</th>
            <th>Địa chỉ</th>
            <th>Tổng đơn</th>
            <th>Ngày tham gia</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="customer in customers" :key="customer.id">
            <td>{{ customer.id }}</td>
            <td>{{ customer.name }}</td>
            <td>{{ customer.email }}</td>
            <td>{{ customer.phone }}</td>
            <td>{{ customer.address }}</td>
            <td>{{ customer.totalOrders }}</td>
            <td>{{ customer.joinDate }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const customers = ref([
  {
    id: 'C001',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    phone: '0123456789',
    address: 'Hà Nội',
    totalOrders: 5,
    joinDate: '2025-01-15'
  },
  {
    id: 'C002',
    name: 'Trần Thị B',
    email: 'tranthib@email.com',
    phone: '0987654321',
    address: 'TP.HCM',
    totalOrders: 3,
    joinDate: '2025-02-01'
  },
  {
    id: 'C003',
    name: 'Lê Văn C',
    email: 'levanc@email.com',
    phone: '0369852147',
    address: 'Đà Nẵng',
    totalOrders: 8,
    joinDate: '2024-12-10'
  }
]);
</script>

<style scoped>
.admin-customers {
  max-width: 1400px;
}

.admin-customers h2 {
  margin: 0 0 2rem 0;
  color: #1e293b;
}

.customers-table {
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
  white-space: nowrap;
}

td {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  color: #1e293b;
}

tbody tr:hover {
  background: #f8fafc;
}
</style>
