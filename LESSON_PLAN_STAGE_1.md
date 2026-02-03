# 📚 Giáo Án Chi Tiết - Giai Đoạn 1: Vue 3 Essentials

**⏱️ Tổng thời gian:** 2-3 tuần (14-21 ngày)  
**🎯 Mục tiêu:** Nắm vững Vue 3 Composition API và xây dựng được ứng dụng E-Commerce cơ bản

---

## 📅 Tuần 1: Vue 3 Core & Composition API

### Ngày 1-2: Setup & Template Basics (2 ngày)

#### 🎯 Mục tiêu
- Setup Vite + Vue 3 project
- Hiểu cấu trúc project Vue 3
- Nắm được `<script setup>` syntax
- Sử dụng template directives cơ bản

#### 📖 Nội dung lý thuyết

**1. Vite là gì?**
- Build tool nhanh cho modern web
- Hot Module Replacement (HMR) cực nhanh
- Native ESM support

**2. Script Setup Syntax**
```vue
<script setup>
// Code ở đây tự động export và available trong template
// Không cần return trong setup()
import { ref } from 'vue'

const count = ref(0)
const message = ref('Hello Vue 3!')
</script>
```

**3. Template Directives**
- `v-bind` hoặc `:` - Bind data vào attributes
- `v-model` - Two-way binding
- `v-if` / `v-else` / `v-show` - Conditional rendering
- `v-for` - List rendering
- `@` hoặc `v-on` - Event handling

#### 💻 Code Examples

**Example 1: Counter App**
```vue
<template>
  <div class="counter">
    <h1>Counter: {{ count }}</h1>
    <button @click="increment">+</button>
    <button @click="decrement">-</button>
    <button @click="reset">Reset</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}
</script>

<style scoped>
.counter {
  text-align: center;
  padding: 2rem;
}

button {
  margin: 0 0.5rem;
  padding: 0.5rem 1rem;
}
</style>
```

**Example 2: Todo List with v-for**
```vue
<template>
  <div class="todo-app">
    <h1>My Todos</h1>
    
    <!-- Input form -->
    <div class="input-group">
      <input 
        v-model="newTodo" 
        @keyup.enter="addTodo"
        placeholder="Add a new todo..."
      />
      <button @click="addTodo">Add</button>
    </div>

    <!-- Todo list -->
    <ul>
      <li v-for="todo in todos" :key="todo.id">
        <input 
          type="checkbox" 
          v-model="todo.completed"
        />
        <span :class="{ completed: todo.completed }">
          {{ todo.text }}
        </span>
        <button @click="removeTodo(todo.id)">Delete</button>
      </li>
    </ul>

    <!-- Stats -->
    <div class="stats">
      <p>Total: {{ todos.length }}</p>
      <p>Completed: {{ completedCount }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const newTodo = ref('')
const todos = ref([
  { id: 1, text: 'Learn Vue 3', completed: false },
  { id: 2, text: 'Build E-Commerce', completed: false }
])

let nextId = 3

const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({
      id: nextId++,
      text: newTodo.value,
      completed: false
    })
    newTodo.value = ''
  }
}

const removeTodo = (id) => {
  todos.value = todos.value.filter(todo => todo.id !== id)
}

const completedCount = computed(() => {
  return todos.value.filter(todo => todo.completed).length
})
</script>

<style scoped>
.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.input-group {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

input[type="text"] {
  flex: 1;
  padding: 0.5rem;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
}
</style>
```

#### ✍️ Bài tập thực hành

**Bài 1: Temperature Converter**
Tạo app chuyển đổi nhiệt độ giữa Celsius và Fahrenheit
- Input cho Celsius, tự động convert sang Fahrenheit
- Input cho Fahrenheit, tự động convert sang Celsius
- Hiển thị kết quả realtime

**Bài 2: Shopping Cart (Version 1)**
- Hiển thị danh sách sản phẩm (mảng cố định)
- Mỗi sản phẩm có: tên, giá, nút "Add to Cart"
- Hiển thị số lượng items trong cart
- Hiển thị tổng tiền

**Yêu cầu:**
- Sử dụng ref() cho reactive data
- Sử dụng computed() cho tính toán
- Sử dụng v-for để render products
- Style đơn giản với CSS

---

### Ngày 3-4: ref() vs reactive() & Computed (2 ngày)

#### 🎯 Mục tiêu
- Hiểu sâu về reactivity trong Vue 3
- Biết khi nào dùng ref(), khi nào dùng reactive()
- Sử dụng computed properties hiệu quả
- Hiểu về watchers

#### 📖 Nội dung lý thuyết

**1. ref() - Reference to a value**
```javascript
import { ref } from 'vue'

// Primitive values
const count = ref(0)
const message = ref('Hello')

// Access/modify value
console.log(count.value) // 0
count.value++ // increment

// Object (still use .value)
const user = ref({ name: 'John', age: 25 })
console.log(user.value.name) // 'John'
user.value.age = 26
```

**2. reactive() - Reactive Object**
```javascript
import { reactive } from 'vue'

// Object
const state = reactive({
  count: 0,
  message: 'Hello'
})

// Access/modify directly (NO .value)
console.log(state.count) // 0
state.count++

// Nested objects
const user = reactive({
  profile: {
    name: 'John',
    age: 25
  },
  settings: {
    theme: 'dark'
  }
})

user.profile.age = 26 // works
```

**3. Khi nào dùng gì?**
- **ref()**: Primitive values (string, number, boolean), hoặc khi cần reassign
- **reactive()**: Objects/Arrays với nhiều properties, không cần reassign

**4. Computed Properties**
```javascript
import { ref, computed } from 'vue'

const firstName = ref('John')
const lastName = ref('Doe')

// Read-only computed
const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`
})

// Writable computed
const fullName = computed({
  get() {
    return `${firstName.value} ${lastName.value}`
  },
  set(newValue) {
    [firstName.value, lastName.value] = newValue.split(' ')
  }
})
```

**5. Watchers**
```javascript
import { ref, watch } from 'vue'

const count = ref(0)

// Watch a single ref
watch(count, (newValue, oldValue) => {
  console.log(`Count changed from ${oldValue} to ${newValue}`)
})

// Watch multiple sources
watch([count, message], ([newCount, newMessage], [oldCount, oldMessage]) => {
  console.log('Something changed')
})

// Watch object property
const user = reactive({ name: 'John', age: 25 })

watch(() => user.age, (newAge, oldAge) => {
  console.log(`Age changed from ${oldAge} to ${newAge}`)
})
```

#### 💻 Code Examples

**Example 1: Shopping Cart with Computed**
```vue
<template>
  <div class="cart">
    <h1>Shopping Cart</h1>
    
    <div class="products">
      <div v-for="product in products" :key="product.id" class="product">
        <h3>{{ product.name }}</h3>
        <p>Price: ${{ product.price }}</p>
        <button @click="addToCart(product)">Add to Cart</button>
      </div>
    </div>

    <div class="cart-summary">
      <h2>Cart ({{ cartItemCount }} items)</h2>
      <div v-for="item in cart" :key="item.id" class="cart-item">
        <span>{{ item.name }} x {{ item.quantity }}</span>
        <span>${{ item.price * item.quantity }}</span>
        <button @click="removeFromCart(item.id)">Remove</button>
      </div>
      <div class="total">
        <strong>Total: ${{ cartTotal }}</strong>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const products = ref([
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Mouse', price: 29 },
  { id: 3, name: 'Keyboard', price: 79 },
  { id: 4, name: 'Monitor', price: 299 }
])

const cart = ref([])

const addToCart = (product) => {
  const existingItem = cart.value.find(item => item.id === product.id)
  
  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.value.push({
      ...product,
      quantity: 1
    })
  }
}

const removeFromCart = (productId) => {
  cart.value = cart.value.filter(item => item.id !== productId)
}

// Computed properties
const cartItemCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0)
})

const cartTotal = computed(() => {
  return cart.value.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)
})
</script>
```

**Example 2: Form with Validation**
```vue
<template>
  <div class="register-form">
    <h1>Register</h1>
    
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>Username:</label>
        <input v-model="formData.username" type="text" />
        <span v-if="errors.username" class="error">
          {{ errors.username }}
        </span>
      </div>

      <div class="form-group">
        <label>Email:</label>
        <input v-model="formData.email" type="email" />
        <span v-if="errors.email" class="error">
          {{ errors.email }}
        </span>
      </div>

      <div class="form-group">
        <label>Password:</label>
        <input v-model="formData.password" type="password" />
        <span v-if="errors.password" class="error">
          {{ errors.password }}
        </span>
        <div class="password-strength">
          Strength: <span :class="passwordStrengthClass">
            {{ passwordStrength }}
          </span>
        </div>
      </div>

      <div class="form-group">
        <label>Confirm Password:</label>
        <input v-model="formData.confirmPassword" type="password" />
        <span v-if="errors.confirmPassword" class="error">
          {{ errors.confirmPassword }}
        </span>
      </div>

      <button type="submit" :disabled="!isFormValid">
        Register
      </button>
    </form>

    <div v-if="isSubmitted" class="success">
      Registration successful!
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'

const formData = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const isSubmitted = ref(false)

// Computed: Password strength
const passwordStrength = computed(() => {
  const password = formData.password
  if (password.length === 0) return 'None'
  if (password.length < 6) return 'Weak'
  if (password.length < 10) return 'Medium'
  if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
    return 'Strong'
  }
  return 'Medium'
})

const passwordStrengthClass = computed(() => {
  return {
    'strength-weak': passwordStrength.value === 'Weak',
    'strength-medium': passwordStrength.value === 'Medium',
    'strength-strong': passwordStrength.value === 'Strong'
  }
})

// Computed: Form validation
const isFormValid = computed(() => {
  return formData.username.length >= 3 &&
         formData.email.includes('@') &&
         formData.password.length >= 6 &&
         formData.password === formData.confirmPassword &&
         !Object.values(errors).some(error => error !== '')
})

// Watch: Validate on change
watch(() => formData.username, (newValue) => {
  if (newValue.length === 0) {
    errors.username = 'Username is required'
  } else if (newValue.length < 3) {
    errors.username = 'Username must be at least 3 characters'
  } else {
    errors.username = ''
  }
})

watch(() => formData.email, (newValue) => {
  if (newValue.length === 0) {
    errors.email = 'Email is required'
  } else if (!newValue.includes('@')) {
    errors.email = 'Invalid email format'
  } else {
    errors.email = ''
  }
})

watch(() => formData.password, (newValue) => {
  if (newValue.length === 0) {
    errors.password = 'Password is required'
  } else if (newValue.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  } else {
    errors.password = ''
  }
})

watch(() => formData.confirmPassword, (newValue) => {
  if (newValue !== formData.password) {
    errors.confirmPassword = 'Passwords do not match'
  } else {
    errors.confirmPassword = ''
  }
})

const handleSubmit = () => {
  if (isFormValid.value) {
    console.log('Form submitted:', formData)
    isSubmitted.value = true
    
    // Reset form after 2 seconds
    setTimeout(() => {
      Object.assign(formData, {
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      })
      isSubmitted.value = false
    }, 2000)
  }
}
</script>

<style scoped>
.form-group {
  margin-bottom: 1rem;
}

.error {
  color: red;
  font-size: 0.875rem;
}

.success {
  color: green;
  padding: 1rem;
  background: #d4edda;
  border-radius: 4px;
  margin-top: 1rem;
}

.password-strength {
  margin-top: 0.5rem;
  font-size: 0.875rem;
}

.strength-weak { color: red; }
.strength-medium { color: orange; }
.strength-strong { color: green; }
</style>
```

#### ✍️ Bài tập thực hành

**Bài 1: Product Filter**
Tạo trang products với filter
- Danh sách 10 products (name, price, category)
- Filter theo category (All, Electronics, Clothing, Books)
- Filter theo giá (< $50, $50-$100, > $100)
- Search box tìm theo tên
- Hiển thị số lượng products tìm được
- Sort theo giá (Low to High, High to Low)

**Bài 2: Budget Tracker**
- Input: description, amount, type (income/expense)
- List transactions
- Computed: total income, total expense, balance
- Watch: Alert khi balance < 0
- Style khác nhau cho income (green) và expense (red)

---

### Ngày 5-7: Components & Props (3 ngày)

#### 🎯 Mục tiêu
- Tạo và sử dụng components
- Truyền data qua Props
- Emit events từ child lên parent
- Component communication patterns

#### 📖 Nội dung lý thuyết

**1. Component Basics**
```vue
<!-- ProductCard.vue -->
<template>
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <p>${{ product.price }}</p>
    <button @click="handleClick">Add to Cart</button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

// Define props
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

// Define emits
const emit = defineEmits(['add-to-cart'])

const handleClick = () => {
  emit('add-to-cart', props.product)
}
</script>
```

**2. Using Component**
```vue
<!-- App.vue -->
<template>
  <div>
    <ProductCard 
      v-for="product in products"
      :key="product.id"
      :product="product"
      @add-to-cart="handleAddToCart"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from './components/ProductCard.vue'

const products = ref([...])

const handleAddToCart = (product) => {
  console.log('Add to cart:', product)
}
</script>
```

**3. Props Validation**
```javascript
const props = defineProps({
  // Type check
  name: String,
  age: Number,
  
  // Multiple types
  id: [String, Number],
  
  // Required
  email: {
    type: String,
    required: true
  },
  
  // Default value
  role: {
    type: String,
    default: 'user'
  },
  
  // Custom validator
  price: {
    type: Number,
    validator: (value) => value > 0
  },
  
  // Object/Array default must be function
  user: {
    type: Object,
    default: () => ({ name: 'Guest' })
  }
})
```

**4. Slots**
```vue
<!-- BaseCard.vue -->
<template>
  <div class="card">
    <div class="card-header">
      <slot name="header"></slot>
    </div>
    <div class="card-body">
      <slot></slot> <!-- default slot -->
    </div>
    <div class="card-footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<!-- Usage -->
<BaseCard>
  <template #header>
    <h2>Product Title</h2>
  </template>
  
  <p>Product description goes here...</p>
  
  <template #footer>
    <button>Buy Now</button>
  </template>
</BaseCard>
```

#### 💻 Code Examples

**Example 1: Reusable Components**

**ProductCard.vue**
```vue
<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.name" />
    <div class="product-info">
      <h3>{{ product.name }}</h3>
      <p class="description">{{ product.description }}</p>
      <div class="price-section">
        <span class="price">${{ product.price }}</span>
        <span v-if="product.oldPrice" class="old-price">
          ${{ product.oldPrice }}
        </span>
      </div>
      <div class="actions">
        <button @click="handleAddToCart" class="btn-primary">
          Add to Cart
        </button>
        <button @click="handleQuickView" class="btn-secondary">
          Quick View
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
    validator: (product) => {
      return product.id && product.name && product.price
    }
  }
})

const emit = defineEmits(['add-to-cart', 'quick-view'])

const handleAddToCart = () => {
  emit('add-to-cart', props.product)
}

const handleQuickView = () => {
  emit('quick-view', props.product)
}
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2563eb;
}

.old-price {
  text-decoration: line-through;
  color: #999;
  margin-left: 0.5rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}
</style>
```

**CartItem.vue**
```vue
<template>
  <div class="cart-item">
    <img :src="item.image" :alt="item.name" />
    <div class="item-details">
      <h4>{{ item.name }}</h4>
      <p class="price">${{ item.price }}</p>
    </div>
    <div class="quantity-control">
      <button @click="decreaseQuantity" :disabled="item.quantity <= 1">
        -
      </button>
      <span>{{ item.quantity }}</span>
      <button @click="increaseQuantity">
        +
      </button>
    </div>
    <div class="item-total">
      ${{ itemTotal }}
    </div>
    <button @click="handleRemove" class="btn-remove">
      Remove
    </button>
  </div>
</template>

<script setup>
import { computed, defineProps, defineEmits } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update-quantity', 'remove'])

const itemTotal = computed(() => {
  return (props.item.price * props.item.quantity).toFixed(2)
})

const increaseQuantity = () => {
  emit('update-quantity', {
    id: props.item.id,
    quantity: props.item.quantity + 1
  })
}

const decreaseQuantity = () => {
  if (props.item.quantity > 1) {
    emit('update-quantity', {
      id: props.item.id,
      quantity: props.item.quantity - 1
    })
  }
}

const handleRemove = () => {
  emit('remove', props.item.id)
}
</script>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.cart-item img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-control button {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.item-total {
  font-weight: bold;
  font-size: 1.1rem;
}

.btn-remove {
  padding: 0.5rem 1rem;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
```

**App.vue - Using Components**
```vue
<template>
  <div class="app">
    <header class="app-header">
      <h1>My E-Shop</h1>
      <div class="cart-icon" @click="showCart = !showCart">
        🛒 Cart ({{ cartItemCount }})
      </div>
    </header>

    <main>
      <!-- Product Grid -->
      <div v-if="!showCart" class="product-grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
          @quick-view="showProductModal"
        />
      </div>

      <!-- Cart View -->
      <div v-else class="cart-view">
        <h2>Shopping Cart</h2>
        <div v-if="cart.length === 0">
          Your cart is empty
        </div>
        <div v-else>
          <CartItem
            v-for="item in cart"
            :key="item.id"
            :item="item"
            @update-quantity="updateQuantity"
            @remove="removeFromCart"
          />
          <div class="cart-total">
            <h3>Total: ${{ cartTotal }}</h3>
            <button class="btn-checkout">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from './components/ProductCard.vue'
import CartItem from './components/CartItem.vue'

const showCart = ref(false)

const products = ref([
  {
    id: 1,
    name: 'Laptop Pro',
    description: 'High performance laptop',
    price: 1299,
    oldPrice: 1499,
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic design',
    price: 29,
    image: 'https://via.placeholder.com/300'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    description: 'RGB backlight',
    price: 89,
    oldPrice: 120,
    image: 'https://via.placeholder.com/300'
  }
])

const cart = ref([])

const addToCart = (product) => {
  const existingItem = cart.value.find(item => item.id === product.id)
  
  if (existingItem) {
    existingItem.quantity++
  } else {
    cart.value.push({
      ...product,
      quantity: 1
    })
  }
}

const updateQuantity = ({ id, quantity }) => {
  const item = cart.value.find(item => item.id === id)
  if (item) {
    item.quantity = quantity
  }
}

const removeFromCart = (id) => {
  cart.value = cart.value.filter(item => item.id !== id)
}

const showProductModal = (product) => {
  alert(`Quick view: ${product.name}`)
}

const cartItemCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0)
})

const cartTotal = computed(() => {
  return cart.value.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0).toFixed(2)
})
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #1e293b;
  color: white;
}

.cart-icon {
  cursor: pointer;
  font-size: 1.2rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  padding: 2rem;
}

.cart-view {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 2rem;
}

.cart-total {
  margin-top: 2rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 8px;
  text-align: right;
}

.btn-checkout {
  margin-top: 1rem;
  padding: 1rem 2rem;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
}
</style>
```

#### ✍️ Bài tập thực hành

**Bài 1: Component Library**
Tạo các reusable components:
- `Button.vue` (variants: primary, secondary, danger, sizes: sm, md, lg)
- `Card.vue` (với slots: header, body, footer)
- `Modal.vue` (có thể open/close)
- `Input.vue` (với label và error message)

**Bài 2: Blog Posts App**
- Component `PostCard` (title, excerpt, author, date, image)
- Component `PostList` (hiển thị list PostCard)
- Component `PostDetail` (full post content)
- Click vào PostCard để xem detail
- Like button cho mỗi post

**Bài 3: Product Review System**
- Component `ReviewItem` (user, rating stars, comment, date)
- Component `ReviewForm` (form để add review)
- Component `RatingStars` (display và input stars)
- Parent component quản lý list reviews

---

## 📅 Tuần 2: Composables & Vue Router

### Ngày 8-10: Composables (3 ngày)

#### 🎯 Mục tiêu
- Hiểu concept của Composables
- Tạo reusable logic với composables
- Tổ chức code tốt hơn
- Share state giữa components

#### 📖 Nội dung lý thuyết

**1. Composables là gì?**
- Functions sử dụng Composition API
- Reusable logic
- Stateful logic
- Side effects

**2. Naming Convention**
- File name: `useFeatureName.js`
- Function name: `useFeatureName()`
- Example: `useCart.js`, `useAuth.js`, `useFetch.js`

**3. Basic Structure**
```javascript
// composables/useCounter.js
import { ref, computed } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  const increment = () => {
    count.value++
  }
  
  const decrement = () => {
    count.value--
  }
  
  const isEven = computed(() => count.value % 2 === 0)
  
  return {
    count,
    increment,
    decrement,
    isEven
  }
}

// Usage in component
import { useCounter } from '@/composables/useCounter'

const { count, increment, decrement, isEven } = useCounter(10)
```

#### 💻 Code Examples

**useCart.js - Shopping Cart Logic**
```javascript
// composables/useCart.js
import { ref, computed } from 'vue'

const cart = ref([])

export function useCart() {
  const addToCart = (product, quantity = 1) => {
    const existingItem = cart.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.value.push({
        ...product,
        quantity
      })
    }
  }
  
  const removeFromCart = (productId) => {
    cart.value = cart.value.filter(item => item.id !== productId)
  }
  
  const updateQuantity = (productId, quantity) => {
    const item = cart.value.find(item => item.id === productId)
    if (item) {
      item.quantity = quantity
    }
  }
  
  const clearCart = () => {
    cart.value = []
  }
  
  const cartItemCount = computed(() => {
    return cart.value.reduce((total, item) => total + item.quantity, 0)
  })
  
  const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)
  })
  
  const hasItems = computed(() => cart.value.length > 0)
  
  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartItemCount,
    cartTotal,
    hasItems
  }
}
```

**useFetch.js - API Fetching**
```javascript
// composables/useFetch.js
import { ref } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)
  
  const fetchData = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      data.value = await response.json()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }
  
  return {
    data,
    error,
    loading,
    fetchData
  }
}

// Usage
const { data, error, loading, fetchData } = useFetch('https://api.example.com/products')

// Call on mount
onMounted(() => {
  fetchData()
})
```

**useLocalStorage.js - Persist Data**
```javascript
// composables/useLocalStorage.js
import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  // Get initial value from localStorage or use default
  const storedValue = localStorage.getItem(key)
  const data = ref(storedValue ? JSON.parse(storedValue) : defaultValue)
  
  // Watch for changes and update localStorage
  watch(data, (newValue) => {
    localStorage.setItem(key, JSON.stringify(newValue))
  }, { deep: true })
  
  const remove = () => {
    localStorage.removeItem(key)
    data.value = defaultValue
  }
  
  return {
    data,
    remove
  }
}

// Usage
const { data: cart } = useLocalStorage('shopping-cart', [])
```

**useAuth.js - Authentication**
```javascript
// composables/useAuth.js
import { ref, computed } from 'vue'

const user = ref(null)
const token = ref(localStorage.getItem('token') || null)

export function useAuth() {
  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  
  const login = async (email, password) => {
    try {
      // Mock API call
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        user.value = data.user
        token.value = data.token
        localStorage.setItem('token', data.token)
        return { success: true }
      } else {
        return { success: false, error: data.message }
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
  
  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }
  
  const register = async (userData) => {
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })
      
      const data = await response.json()
      
      if (response.ok) {
        return { success: true }
      } else {
        return { success: false, error: data.message }
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
  
  const checkAuth = async () => {
    if (!token.value) return
    
    try {
      const response = await fetch('/api/me', {
        headers: {
          'Authorization': `Bearer ${token.value}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        user.value = data.user
      } else {
        logout()
      }
    } catch (error) {
      logout()
    }
  }
  
  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    logout,
    register,
    checkAuth
  }
}
```

#### ✍️ Bài tập thực hành

**Bài 1: useSearch**
Tạo composable cho search functionality
- Input search query
- Debounced search (delay 300ms)
- Filter results
- Highlight matched text
- Search history (lưu 5 searches gần nhất)

**Bài 2: useToggle**
Tạo simple composable cho toggle state
- `value` (boolean ref)
- `toggle()` - switch state
- `setTrue()`, `setFalse()`
- Usage: modals, dropdowns, sidebars

**Bài 3: useProducts**
Tạo composable quản lý products
- Fetch products from API
- Filter by category
- Sort (price, name, date)
- Pagination
- Loading và error states

---

### Ngày 11-14: Vue Router (4 ngày)

#### 🎯 Mục tiêu
- Setup Vue Router
- Tạo routes cho E-Commerce app
- Dynamic routes
- Navigation guards
- Layout system với nested routes

#### 📖 Nội dung lý thuyết

**1. Router Setup**
```bash
npm install vue-router@4
```

```javascript
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Products from '@/views/Products.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/products',
    name: 'Products',
    component: Products
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: () => import('@/views/ProductDetail.vue') // Lazy loading
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
```

```javascript
// main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App)
  .use(router)
  .mount('#app')
```

**2. Navigation**
```vue
<template>
  <!-- Declarative -->
  <router-link to="/">Home</router-link>
  <router-link :to="{ name: 'Products' }">Products</router-link>
  <router-link :to="{ name: 'ProductDetail', params: { id: 123 } }">
    Product 123
  </router-link>
  
  <!-- Programmatic -->
  <button @click="goToProducts">Go to Products</button>
  <button @click="goBack">Go Back</button>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToProducts = () => {
  router.push('/products')
  // or
  router.push({ name: 'Products' })
}

const goBack = () => {
  router.back()
}
</script>
```

**3. Route Parameters & Query**
```javascript
// Route: /products/:id?category=electronics&sort=price

import { useRoute } from 'vue-router'

const route = useRoute()

// Params
const productId = route.params.id

// Query
const category = route.query.category // 'electronics'
const sort = route.query.sort // 'price'

// Watch params changes
watch(() => route.params.id, (newId) => {
  console.log('Product ID changed to:', newId)
})
```

**4. Navigation Guards**
```javascript
// Global guard
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('token')
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

// Per-route guard
{
  path: '/admin',
  component: AdminDashboard,
  beforeEnter: (to, from, next) => {
    const isAdmin = checkAdminStatus()
    if (isAdmin) {
      next()
    } else {
      next('/')
    }
  }
}

// In-component guard
import { onBeforeRouteLeave } from 'vue-router'

onBeforeRouteLeave((to, from) => {
  const answer = window.confirm('Do you really want to leave?')
  if (!answer) return false
})
```

**5. Nested Routes & Layouts**
```javascript
{
  path: '/admin',
  component: AdminLayout,
  meta: { requiresAuth: true, requiresAdmin: true },
  children: [
    {
      path: '',
      name: 'AdminDashboard',
      component: Dashboard
    },
    {
      path: 'products',
      name: 'AdminProducts',
      component: AdminProducts
    },
    {
      path: 'orders',
      name: 'AdminOrders',
      component: AdminOrders
    }
  ]
}
```

#### 💻 Complete Router Example

**router/index.js**
```javascript
import { createRouter, createWebHistory } from 'vue-router'

// Layouts
import StorefrontLayout from '@/layouts/StorefrontLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

// Storefront Views
import Home from '@/views/storefront/Home.vue'
import Products from '@/views/storefront/Products.vue'
import ProductDetail from '@/views/storefront/ProductDetail.vue'
import Cart from '@/views/storefront/Cart.vue'
import Checkout from '@/views/storefront/Checkout.vue'
import Login from '@/views/storefront/Login.vue'
import Register from '@/views/storefront/Register.vue'

// Admin Views
import AdminDashboard from '@/views/admin/Dashboard.vue'
import AdminProducts from '@/views/admin/Products.vue'
import AdminOrders from '@/views/admin/Orders.vue'
import AdminCustomers from '@/views/admin/Customers.vue'

const routes = [
  // Storefront Routes
  {
    path: '/',
    component: StorefrontLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home
      },
      {
        path: 'products',
        name: 'Products',
        component: Products
      },
      {
        path: 'products/:id',
        name: 'ProductDetail',
        component: ProductDetail
      },
      {
        path: 'cart',
        name: 'Cart',
        component: Cart
      },
      {
        path: 'checkout',
        name: 'Checkout',
        component: Checkout,
        meta: { requiresAuth: true }
      },
      {
        path: 'login',
        name: 'Login',
        component: Login
      },
      {
        path: 'register',
        name: 'Register',
        component: Register
      }
    ]
  },
  
  // Admin Routes
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'AdminDashboard',
        component: AdminDashboard
      },
      {
        path: 'products',
        name: 'AdminProducts',
        component: AdminProducts
      },
      {
        path: 'orders',
        name: 'AdminOrders',
        component: AdminOrders
      },
      {
        path: 'customers',
        name: 'AdminCustomers',
        component: AdminCustomers
      }
    ]
  },
  
  // 404 Not Found
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Global Navigation Guards
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('token')
  const isAdmin = localStorage.getItem('isAdmin') === 'true'
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.requiresAdmin && !isAdmin) {
    next({ name: 'Home' })
  } else {
    next()
  }
})

export default router
```

**StorefrontLayout.vue**
```vue
<template>
  <div class="storefront-layout">
    <header class="main-header">
      <div class="container">
        <router-link to="/" class="logo">
          🛍️ E-Shop
        </router-link>
        
        <nav class="main-nav">
          <router-link to="/">Home</router-link>
          <router-link to="/products">Products</router-link>
        </nav>
        
        <div class="header-actions">
          <router-link to="/cart" class="cart-link">
            🛒 Cart ({{ cartItemCount }})
          </router-link>
          
          <div v-if="isAuthenticated">
            <span>Hi, {{ user.name }}</span>
            <button @click="handleLogout">Logout</button>
          </div>
          <div v-else>
            <router-link to="/login">Login</router-link>
            <router-link to="/register">Register</router-link>
          </div>
        </div>
      </div>
    </header>
    
    <main>
      <router-view />
    </main>
    
    <footer class="main-footer">
      <div class="container">
        <p>&copy; 2026 E-Shop. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCart } from '@/composables/useCart'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { cartItemCount } = useCart()
const { isAuthenticated, user, logout } = useAuth()

const handleLogout = () => {
  logout()
  router.push('/')
}
</script>
```

**AdminLayout.vue**
```vue
<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>Admin Panel</h2>
      </div>
      
      <nav class="sidebar-nav">
        <router-link to="/admin" exact-active-class="active">
          📊 Dashboard
        </router-link>
        <router-link to="/admin/products">
          📦 Products
        </router-link>
        <router-link to="/admin/orders">
          🛒 Orders
        </router-link>
        <router-link to="/admin/customers">
          👥 Customers
        </router-link>
      </nav>
      
      <div class="sidebar-footer">
        <router-link to="/">← Back to Store</router-link>
      </div>
    </aside>
    
    <main class="admin-main">
      <header class="admin-header">
        <h1>{{ pageTitle }}</h1>
        <button @click="handleLogout">Logout</button>
      </header>
      
      <div class="admin-content">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { logout } = useAuth()

const pageTitle = computed(() => {
  const titles = {
    'AdminDashboard': 'Dashboard',
    'AdminProducts': 'Manage Products',
    'AdminOrders': 'Manage Orders',
    'AdminCustomers': 'Manage Customers'
  }
  return titles[route.name] || 'Admin'
})

const handleLogout = () => {
  logout()
  router.push('/login')
}
</script>
```

#### ✍️ Bài tập thực hành

**Bài 1: Complete Routing**
Hoàn thiện routing cho E-Commerce app:
- Home page
- Products list
- Product detail
- Cart
- Checkout (requires auth)
- User profile (requires auth)
- Admin panel (requires admin role)
- Login/Register pages
- 404 page

**Bài 2: Breadcrumbs Component**
Tạo breadcrumb navigation based on current route
- Home > Products > Product Name
- Home > Cart > Checkout
- Style với active state

**Bài 3: Protected Routes**
Implement authentication guards:
- Redirect to login if not authenticated
- Redirect to home if trying to access admin without admin role
- Save intended URL and redirect after login

---

## 📅 Tuần 3: PrimeVue & Build UI

### Ngày 15-17: PrimeVue Components (3 ngày)

#### 🎯 Mục tiêu
- Setup PrimeVue library
- Sử dụng PrimeVue components
- Customize theme
- Build professional UI

#### 📖 Nội dung lý thuyết

**1. PrimeVue Setup**
```bash
npm install primevue@4 primeicons
```

```javascript
// main.js
import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'

const app = createApp(App)

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})

app.mount('#app')
```

**2. Import Components**
```javascript
// Global (main.js)
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'

app.component('Button', Button)
app.component('DataTable', DataTable)

// Local (in component)
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
```

**3. Common Components**
- **Button** - Various button styles
- **DataTable** - Table with sorting, filtering, pagination
- **Dialog** - Modal dialogs
- **Toast** - Notifications
- **Card** - Content container
- **InputText** - Text input
- **Dropdown** - Select dropdown
- **Calendar** - Date picker
- **FileUpload** - File upload
- **Menu** - Navigation menu

#### 💻 Code Examples

**Products DataTable**
```vue
<template>
  <div class="admin-products">
    <div class="header">
      <h1>Products Management</h1>
      <Button 
        label="Add Product" 
        icon="pi pi-plus"
        @click="showAddDialog = true"
      />
    </div>
    
    <DataTable 
      :value="products" 
      :paginator="true" 
      :rows="10"
      :filters="filters"
      filterDisplay="row"
      :loading="loading"
      sortField="name"
      :sortOrder="1"
    >
      <Column field="id" header="ID" sortable></Column>
      <Column field="name" header="Name" sortable>
        <template #filter="{ filterModel, filterCallback }">
          <InputText
            v-model="filterModel.value"
            type="text"
            @input="filterCallback()"
            placeholder="Search by name"
          />
        </template>
      </Column>
      <Column field="price" header="Price" sortable>
        <template #body="slotProps">
          ${{ slotProps.data.price }}
        </template>
      </Column>
      <Column field="stock" header="Stock" sortable>
        <template #body="slotProps">
          <Tag 
            :value="slotProps.data.stock > 0 ? 'In Stock' : 'Out of Stock'"
            :severity="slotProps.data.stock > 0 ? 'success' : 'danger'"
          />
        </template>
      </Column>
      <Column header="Actions">
        <template #body="slotProps">
          <Button 
            icon="pi pi-pencil" 
            class="p-button-rounded p-button-text"
            @click="editProduct(slotProps.data)"
          />
          <Button 
            icon="pi pi-trash" 
            class="p-button-rounded p-button-text p-button-danger"
            @click="confirmDelete(slotProps.data)"
          />
        </template>
      </Column>
    </DataTable>
    
    <!-- Add/Edit Dialog -->
    <Dialog 
      v-model:visible="showAddDialog"
      :header="editMode ? 'Edit Product' : 'Add Product'"
      :modal="true"
      :style="{ width: '500px' }"
    >
      <div class="form-grid">
        <div class="form-group">
          <label>Product Name</label>
          <InputText v-model="formData.name" />
        </div>
        
        <div class="form-group">
          <label>Price</label>
          <InputNumber v-model="formData.price" mode="currency" currency="USD" />
        </div>
        
        <div class="form-group">
          <label>Category</label>
          <Dropdown 
            v-model="formData.category" 
            :options="categories"
            optionLabel="name"
            optionValue="id"
            placeholder="Select category"
          />
        </div>
        
        <div class="form-group">
          <label>Description</label>
          <Textarea v-model="formData.description" rows="4" />
        </div>
        
        <div class="form-group">
          <label>Image</label>
          <FileUpload 
            mode="basic" 
            accept="image/*" 
            :maxFileSize="1000000"
            @select="onFileSelect"
          />
        </div>
      </div>
      
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" @click="showAddDialog = false" class="p-button-text" />
        <Button label="Save" icon="pi pi-check" @click="saveProduct" />
      </template>
    </Dialog>
    
    <!-- Toast for notifications -->
    <Toast />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'primevue/usetoast'
import { FilterMatchMode } from 'primevue/api'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import InputNumber from 'primevue/inputnumber'
import Dropdown from 'primevue/dropdown'
import Textarea from 'primevue/textarea'
import FileUpload from 'primevue/fileupload'
import Tag from 'primevue/tag'
import Toast from 'primevue/toast'

const toast = useToast()

const products = ref([])
const loading = ref(false)
const showAddDialog = ref(false)
const editMode = ref(false)

const formData = ref({
  name: '',
  price: 0,
  category: null,
  description: '',
  image: null
})

const categories = ref([
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Clothing' },
  { id: 3, name: 'Books' }
])

const filters = ref({
  name: { value: null, matchMode: FilterMatchMode.CONTAINS }
})

onMounted(() => {
  loadProducts()
})

const loadProducts = async () => {
  loading.value = true
  // Mock API call
  setTimeout(() => {
    products.value = [
      { id: 1, name: 'Laptop', price: 999, stock: 10, category: 1 },
      { id: 2, name: 'Mouse', price: 29, stock: 50, category: 1 },
      { id: 3, name: 'T-Shirt', price: 19, stock: 0, category: 2 }
    ]
    loading.value = false
  }, 500)
}

const editProduct = (product) => {
  formData.value = { ...product }
  editMode.value = true
  showAddDialog.value = true
}

const confirmDelete = (product) => {
  if (confirm(`Delete ${product.name}?`)) {
    products.value = products.value.filter(p => p.id !== product.id)
    toast.add({
      severity: 'success',
      summary: 'Deleted',
      detail: 'Product deleted successfully',
      life: 3000
    })
  }
}

const saveProduct = () => {
  if (editMode.value) {
    // Update
    const index = products.value.findIndex(p => p.id === formData.value.id)
    products.value[index] = { ...formData.value }
    toast.add({
      severity: 'success',
      summary: 'Updated',
      detail: 'Product updated successfully',
      life: 3000
    })
  } else {
    // Add new
    products.value.push({
      ...formData.value,
      id: products.value.length + 1
    })
    toast.add({
      severity: 'success',
      summary: 'Added',
      detail: 'Product added successfully',
      life: 3000
    })
  }
  
  showAddDialog.value = false
  resetForm()
}

const resetForm = () => {
  formData.value = {
    name: '',
    price: 0,
    category: null,
    description: '',
    image: null
  }
  editMode.value = false
}

const onFileSelect = (event) => {
  formData.value.image = event.files[0]
}
</script>
```

#### ✍️ Bài tập cuối tuần

**Final Project: E-Commerce Frontend Complete**

Hoàn thiện toàn bộ frontend E-Commerce với:

**Storefront:**
1. Home page với featured products
2. Products listing với filters và search
3. Product detail page
4. Shopping cart
5. Checkout form
6. User authentication (UI only)

**Admin Panel:**
1. Dashboard với statistics cards
2. Products management với DataTable
3. Orders list
4. Basic customers list

**Requirements:**
- Sử dụng Vue 3 Composition API
- Implement routing với Vue Router
- Sử dụng composables (useCart, useAuth)
- UI với PrimeVue components
- Responsive design
- LocalStorage cho cart persistence
- Form validation
- Toast notifications

**Deliverables:**
- Working Vue 3 app
- Clean code structure
- Reusable components
- Professional UI

---

## 📝 Đánh giá & Kiểm tra

### Checklist Kiến thức Giai đoạn 1

- [ ] Hiểu và sử dụng thành thạo `<script setup>`
- [ ] Phân biệt ref() vs reactive()
- [ ] Sử dụng computed properties hiệu quả
- [ ] Tạo và sử dụng components với props/emits
- [ ] Tạo composables cho reusable logic
- [ ] Setup và sử dụng Vue Router
- [ ] Implement nested routes và layouts
- [ ] Sử dụng navigation guards
- [ ] Tích hợp PrimeVue components
- [ ] Xây dựng UI responsive

### Bài kiểm tra thực hành

Build một mini E-Commerce app trong 4 giờ với:
- Product listing (từ mock data)
- Add to cart functionality
- Cart page với update quantity
- Simple checkout form
- Admin product management (CRUD)
- Routing giữa các pages
- Responsive UI

---

## 📚 Tài liệu tham khảo

- [Vue 3 Official Docs](https://vuejs.org/)
- [Vue Router Docs](https://router.vuejs.org/)
- [PrimeVue Components](https://primevue.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Composition API RFC](https://vuejs.org/api/composition-api-setup.html)

---

**🎉 Chúc mừng!** Sau khi hoàn thành Giai đoạn 1, bạn đã có foundation vững chắc về Vue 3 để tiếp tục với Backend development!

**Next:** Giai đoạn 2 - Build Full E-Commerce Frontend
