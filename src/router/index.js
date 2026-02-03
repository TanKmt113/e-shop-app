import { createRouter, createWebHistory } from 'vue-router';
import { authMiddleware } from '../middleware/auth';

// Layouts
import AdminLayout from '@/layouts/AdminLayout.vue';
import StorefrontLayout from '@/layouts/StorefrontLayout.vue';

// Admin Views
import AdminDashboard from '@/views/admin/Dashboard.vue';
import AdminProducts from '@/views/admin/Products.vue';
import AdminOrders from '@/views/admin/Orders.vue';
import AdminCustomers from '@/views/admin/Customers.vue';


import AdminLogin from '@/views/admin/Login.vue';

// Storefront Views
import StorefrontHome from '@/views/storefront/Home.vue';
import StorefrontProducts from '@/views/storefront/Products.vue';
import ProductDetail from '@/views/storefront/ProductDetail.vue';
import Cart from '@/views/storefront/Cart.vue';
import Checkout from '@/views/storefront/Checkout.vue';

const routes = [
    {
        path: '/',
        component: StorefrontLayout,
        children: [
            {
                path: '',
                name: 'Home',
                component: StorefrontHome
            },
            {
                path: 'products',
                name: 'Products',
                component: StorefrontProducts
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
                component: Checkout
            }
        ]
    },
    {
        path: '/admin',
        component: AdminLayout,
        meta: { requiresAuth: true, middleware: [authMiddleware] },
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
    {
        path: '/admin/login',
        name: 'AdminLogin',
        component: AdminLogin
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

function nextFactory(context, middleware, index) {
    const subsequentMiddleware = middleware[index];
    if (!subsequentMiddleware) return context.next;
    return (...parameters) => {
        context.next(...parameters);

        const nextMiddleware = nextFactory(context, middleware, index + 1);
        subsequentMiddleware({ ...context, next: nextMiddleware });
    };
}

router.beforeEach((to, from, next) => {
    if (to.meta.middleware) {
        const middleware = Array.isArray(to.meta.middleware)
            ? to.meta.middleware
            : [to.meta.middleware];

        const context = {
            from,
            next,
            router,
            to,
        };
        const nextMiddleware = nextFactory(context, middleware, 1);

        return middleware[0]({ ...context, next: nextMiddleware });
    }
    return next();
});


export default router;
