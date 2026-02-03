<template>
  <div class="cart-page">
    <div class="container">
      <h1>Giỏ hàng</h1>

      <div v-if="cart.length > 0" class="cart-content">
        <div class="cart-items">
          <div v-for="item in cart" :key="item.id" class="cart-item">
            <img :src="item.image" :alt="item.name" />
            <div class="item-info">
              <h3>{{ item.name }}</h3>
              <p class="item-price">{{ formatCurrency(item.price) }}</p>
            </div>
            <div class="quantity-controls">
              <button @click="decreaseQuantity(item)">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="increaseQuantity(item)">+</button>
            </div>
            <div class="item-total">
              <p>{{ formatCurrency(item.price * item.quantity) }}</p>
            </div>
            <button @click="removeFromCart(item.id)" class="btn-remove">
              <i class="pi pi-trash"></i>
            </button>
          </div>
        </div>

        <div class="cart-summary">
          <h2>Tổng quan đơn hàng</h2>
          <div class="summary-row">
            <span>Tạm tính:</span>
            <span>{{ formatCurrency(subtotal) }}</span>
          </div>
          <div class="summary-row">
            <span>Phí vận chuyển:</span>
            <span>{{ formatCurrency(shippingFee) }}</span>
          </div>
          <div class="summary-row total">
            <span>Tổng cộng:</span>
            <span>{{ formatCurrency(total) }}</span>
          </div>
          <router-link to="/checkout" class="btn-checkout">
            Tiến hành thanh toán
          </router-link>
        </div>
      </div>

      <div v-else class="empty-cart">
        <i class="pi pi-shopping-cart"></i>
        <p>Giỏ hàng của bạn đang trống</p>
        <router-link to="/products" class="btn-shop">Tiếp tục mua sắm</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCart } from '@/composables/useCart';

const { 
  cart, 
  removeFromCart, 
  updateQuantity 
} = useCart();

const subtotal = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const shippingFee = computed(() => {
  return subtotal.value > 0 ? 30000 : 0;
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

const increaseQuantity = (item) => {
  updateQuantity(item.id, item.quantity + 1);
};

const decreaseQuantity = (item) => {
  if (item.quantity > 1) {
    updateQuantity(item.id, item.quantity - 1);
  }
};
</script>

<style scoped>
.cart-page {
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

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: 1rem;
  align-items: center;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.cart-item img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
}

.item-info h3 {
  margin: 0 0 0.5rem 0;
  color: #1e293b;
}

.item-price {
  color: #64748b;
  margin: 0;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.quantity-controls button {
  width: 32px;
  height: 32px;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.quantity-controls button:hover {
  background: #f8fafc;
}

.quantity-controls span {
  min-width: 30px;
  text-align: center;
  font-weight: 500;
}

.item-total {
  min-width: 120px;
  text-align: right;
}

.item-total p {
  margin: 0;
  font-size: 1.25rem;
  font-weight: bold;
  color: #3b82f6;
}

.btn-remove {
  padding: 0.5rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-remove:hover {
  background: #dc2626;
}

.cart-summary {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.cart-summary h2 {
  margin: 0 0 1.5rem 0;
  color: #1e293b;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e2e8f0;
}

.summary-row.total {
  font-size: 1.25rem;
  font-weight: bold;
  color: #1e293b;
  margin-top: 1rem;
  border-bottom: none;
}

.btn-checkout {
  display: block;
  width: 100%;
  padding: 1rem;
  margin-top: 1.5rem;
  background: #10b981;
  color: white;
  text-align: center;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: background 0.2s;
}

.btn-checkout:hover {
  background: #059669;
}

.empty-cart {
  text-align: center;
  padding: 4rem 0;
}

.empty-cart i {
  font-size: 5rem;
  color: #cbd5e1;
  margin-bottom: 1rem;
}

.empty-cart p {
  font-size: 1.5rem;
  color: #64748b;
  margin-bottom: 2rem;
}

.btn-shop {
  display: inline-block;
  padding: 1rem 2rem;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s;
}

.btn-shop:hover {
  background: #2563eb;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
  }

  .quantity-controls,
  .item-total {
    grid-column: 2;
  }

  .btn-remove {
    grid-column: 2;
    justify-self: end;
  }
}
</style>
