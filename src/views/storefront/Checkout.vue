<template>
  <div class="checkout-page">
    <div class="container">
      <h1>Thanh toán</h1>

      <div class="checkout-content">
        <div class="checkout-form">
          <div class="form-section">
            <h2>Thông tin giao hàng</h2>
            <div class="form-group">
              <label>Họ và tên *</label>
              <input v-model="checkoutData.fullName" type="text" required />
            </div>
            <div class="form-group">
              <label>Email *</label>
              <input v-model="checkoutData.email" type="email" required />
            </div>
            <div class="form-group">
              <label>Số điện thoại *</label>
              <input v-model="checkoutData.phone" type="tel" required />
            </div>
            <div class="form-group">
              <label>Địa chỉ *</label>
              <textarea v-model="checkoutData.address" rows="3" required></textarea>
            </div>
            <div class="form-group">
              <label>Ghi chú đơn hàng</label>
              <textarea v-model="checkoutData.note" rows="2"></textarea>
            </div>
          </div>

          <div class="form-section">
            <h2>Phương thức thanh toán</h2>
            <div class="payment-methods">
              <label class="payment-option">
                <input v-model="checkoutData.paymentMethod" type="radio" value="cod" />
                <span>Thanh toán khi nhận hàng (COD)</span>
              </label>
              <label class="payment-option">
                <input v-model="checkoutData.paymentMethod" type="radio" value="bank" />
                <span>Chuyển khoản ngân hàng</span>
              </label>
              <label class="payment-option">
                <input v-model="checkoutData.paymentMethod" type="radio" value="momo" />
                <span>Ví MoMo</span>
              </label>
            </div>
          </div>
        </div>

        <div class="order-summary">
          <h2>Đơn hàng của bạn</h2>
          <div class="order-items">
            <div v-for="item in cart" :key="item.id" class="order-item">
              <span>{{ item.name }} x {{ item.quantity }}</span>
              <span>{{ formatCurrency(item.price * item.quantity) }}</span>
            </div>
          </div>
          <div class="order-totals">
            <div class="total-row">
              <span>Tạm tính:</span>
              <span>{{ formatCurrency(subtotal) }}</span>
            </div>
            <div class="total-row">
              <span>Phí vận chuyển:</span>
              <span>{{ formatCurrency(shippingFee) }}</span>
            </div>
            <div class="total-row final">
              <span>Tổng cộng:</span>
              <span>{{ formatCurrency(total) }}</span>
            </div>
          </div>
          <button @click="placeOrder" class="btn-place-order">
            Đặt hàng
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useCart } from '@/composables/useCart';

const router = useRouter();
const { cart, clearCart } = useCart();

const checkoutData = ref({
  fullName: '',
  email: '',
  phone: '',
  address: '',
  note: '',
  paymentMethod: 'cod'
});

const subtotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const shippingFee = computed(() => {
  return 30000;
});

const total = computed(() => {
  return subtotal.value + shippingFee.value;
});

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

const placeOrder = () => {
  if (!checkoutData.value.fullName || !checkoutData.value.email || 
      !checkoutData.value.phone || !checkoutData.value.address) {
    alert('Vui lòng điền đầy đủ thông tin giao hàng!');
    return;
  }

  alert('Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
  clearCart();
  router.push('/');
};
</script>

<style scoped>
.checkout-page {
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

.checkout-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-section h2 {
  margin: 0 0 1.5rem 0;
  color: #1e293b;
  font-size: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #475569;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.2s;
}

.payment-option:has(input:checked) {
  border-color: #3b82f6;
  background: #eff6ff;
}

.payment-option input {
  cursor: pointer;
}

.payment-option span {
  font-weight: 500;
  color: #1e293b;
}

.order-summary {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.order-summary h2 {
  margin: 0 0 1.5rem 0;
  color: #1e293b;
}

.order-items {
  border-top: 1px solid #e2e8f0;
  padding-top: 1rem;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  color: #475569;
}

.order-totals {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 2px solid #e2e8f0;
}

.total-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #475569;
}

.total-row.final {
  font-size: 1.25rem;
  font-weight: bold;
  color: #1e293b;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}

.btn-place-order {
  width: 100%;
  padding: 1rem;
  margin-top: 1.5rem;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-place-order:hover {
  background: #059669;
}

@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
}
</style>
