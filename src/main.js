import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router';
import PrimeVue from 'primevue/config';
import Aura from '@primevue/themes/aura';
import 'primeicons/primeicons.css';

const app = createApp(App);

app.use(router);
app.use(PrimeVue, {
    theme: {
        preset: Aura, // Cấu hình theme mặc định
        options: {
            darkModeSelector: '.my-app-dark', // Tùy chọn class cho Dark Mode
        }
    }
});

app.mount('#app');