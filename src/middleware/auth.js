export function authMiddleware({ to, from, next }) {
    const isAuthenticated = localStorage.getItem('isAdmin') === 'true';
    if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!isAuthenticated) {
            next({ name: 'AdminLogin' });
        } else {
            next();
        }
    } else {
        next();
    }
}