<template>
  <div class="product-detail">
    <div class="container">
      <div v-if="product" class="detail-grid">
        <div class="product-image">
          <img :src="product.image" :alt="product.name" />
        </div>
        
        <div class="product-details">
          <h1>{{ product.name }}</h1>
          <p class="price">{{ formatCurrency(product.price) }}</p>
          <p class="description">{{ product.description }}</p>
          
          <div class="product-specs">
            <h3>Thông số kỹ thuật</h3>
            <ul>
              <li><strong>Danh mục:</strong> {{ getCategoryName(product.category) }}</li>
              <li><strong>Tình trạng:</strong> Còn hàng</li>
              <li><strong>Bảo hành:</strong> 12 tháng</li>
            </ul>
          </div>

          <div class="quantity-selector">
            <label>Số lượng:</label>
            <div class="quantity-controls">
              <button @click="decreaseQuantity">-</button>
              <input v-model.number="quantity" type="number" min="1" />
              <button @click="increaseQuantity">+</button>
            </div>
          </div>

          <div class="action-buttons">
            <button @click="addToCart" class="btn-add-cart">
              <i class="pi pi-shopping-cart"></i>
              Thêm vào giỏ hàng
            </button>
            <button @click="buyNow" class="btn-buy-now">
              Mua ngay
            </button>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <p>Không tìm thấy sản phẩm</p>
        <router-link to="/products" class="btn-back">Quay lại</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCart } from '@/composables/useCart';

const route = useRoute();
const router = useRouter();
const { addToCart: addItemToCart } = useCart();

const product = ref(null);
const quantity = ref(1);

// Dữ liệu mẫu (trong thực tế sẽ fetch từ API)
const products = [
  {
    id: 1,
    name: 'Laptop Dell XPS 13',
    description: 'Laptop cao cấp với thiết kế sang trọng, hiệu năng mạnh mẽ phục vụ công việc và giải trí.',
    price: 25000000,
    category: 'laptop',
    image: 'https://via.placeholder.com/600'
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    description: 'Điện thoại thông minh cao cấp với chip A17 Pro, camera chuyên nghiệp.',
    price: 28000000,
    category: 'phone',
    image: 'https://via.placeholder.com/600'
  },
  {
    id: 3,
    name: 'Samsung Galaxy S24',
    description: 'Smartphone Android hàng đầu với màn hình AMOLED sắc nét.',
    price: 22000000,
    category: 'phone',
    image: 'https://via.placeholder.com/600'
  }
];

onMounted(() => {
  const productId = parseInt(route.params.id);
  product.value = products.find(p => p.id === productId);
});

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
};

const getCategoryName = (category) => {
  const categories = {
    laptop: 'Laptop',
    phone: 'Điện thoại',
    tablet: 'Máy tính bảng'
  };
  return categories[category] || category;
};

const increaseQuantity = () => {
  quantity.value++;
};

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--;
  }
};

const addToCart = () => {
  addItemToCart(product.value, quantity.value);
  alert(`Đã thêm ${quantity.value} ${product.value.name} vào giỏ hàng!`);
};

const buyNow = () => {
  addItemToCart(product.value, quantity.value);
  router.push('/checkout');
};
</script>

<style scoped>
.product-detail {
  padding: 3rem 0;
  min-height: calc(100vh - 300px);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-image img {
  width: 100%;
  border-radius: 8px;
}

.product-details h1 {
  margin: 0 0 1rem 0;
  font-size: 2rem;
  color: #1e293b;
}

.price {
  font-size: 2rem;
  font-weight: bold;
  color: #3b82f6;
  margin: 1rem 0;
}

.description {
  color: #64748b;
  line-height: 1.6;
  margin: 1.5rem 0;
}

.product-specs {
  margin: 2rem 0;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 8px;
}

.product-specs h3 {
  margin: 0 0 1rem 0;
  color: #1e293b;
}

.product-specs ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.product-specs li {
  padding: 0.5rem 0;
  color: #475569;
}

.quantity-selector {
  margin: 2rem 0;
}

.quantity-selector label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #1e293b;
}

.quantity-controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.quantity-controls button {
  width: 40px;
  height: 40px;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1.25rem;
  transition: background 0.2s;
}

.quantity-controls button:hover {
  background: #f8fafc;
}

.quantity-controls input {
  width: 80px;
  height: 40px;
  text-align: center;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 1rem;
}

.action-buttons {
  display: flex;
  gap: 1rem;
}

.btn-add-cart,
.btn-buy-now {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: transform 0.2s;
}

.btn-add-cart {
  background: #3b82f6;
  color: white;
}

.btn-add-cart:hover {
  background: #2563eb;
}

.btn-buy-now {
  background: #10b981;
  color: white;
}

.btn-buy-now:hover {
  background: #059669;
}

.not-found {
  text-align: center;
  padding: 4rem 0;
}

.not-found p {
  font-size: 1.5rem;
  color: #64748b;
  margin-bottom: 2rem;
}

.btn-back {
  display: inline-block;
  padding: 1rem 2rem;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s;
}

.btn-back:hover {
  background: #2563eb;
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
